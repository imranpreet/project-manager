const axios = require('axios');

class AIService {
  constructor() {
    this.apiKey = process.env.GROQ_API_KEY;
    this.apiUrl = process.env.GROQ_API_URL;
  }

  async generateTasks(projectDescription, context = '') {
    try {
      if (!this.apiKey || !this.apiUrl) {
        console.error('Groq API configuration missing');
        throw new Error('AI service not configured. Please check API keys.');
      }

      const prompt = `You are a project management AI assistant. Based on the following project description, generate a list of tasks that should be completed.

Project Description: ${projectDescription}
${context ? `Additional Context: ${context}` : ''}

Generate 5-8 actionable tasks. For each task, provide:
- Title (concise)
- Description (detailed)
- Priority (low, medium, high, or critical)
- Estimated time in hours

IMPORTANT: Return ONLY a valid JSON array. No additional text or explanation.

Format: [{"title":"Task name","description":"Detailed description","priority":"medium","estimatedTime":4}]`;

      console.log('Calling Groq API for task generation...');
      
      const response = await axios.post(
        this.apiUrl,
        {
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful project management assistant that generates structured task lists in JSON format. Always respond with valid JSON only.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000 // 30 second timeout
        }
      );

      console.log('Groq API response received');
      
      const content = response.data.choices[0].message.content;
      
      // Try to parse JSON from the response
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const tasks = JSON.parse(jsonMatch[0]);
        console.log(`Generated ${tasks.length} tasks`);
        return tasks;
      }
      
      console.warn('No JSON found in response');
      return [];
    } catch (error) {
      console.error('AI Service Error Details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please try again.');
      }
      
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check configuration.');
      }
      
      if (error.response?.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      
      throw new Error(error.response?.data?.error?.message || 'Failed to generate tasks. Please try again.');
    }
  }

  async generateSubTasks(taskTitle, taskDescription) {
    try {
      if (!this.apiKey || !this.apiUrl) {
        throw new Error('AI service not configured. Please check API keys.');
      }

      const prompt = `Break down the following task into 3-5 smaller sub-tasks:

Task: ${taskTitle}
Description: ${taskDescription}

Generate sub-tasks that are specific and actionable.

IMPORTANT: Return ONLY a valid JSON array. No additional text.

Format: [{"title":"Subtask 1"},{"title":"Subtask 2"}]`;

      console.log('Calling Groq API for subtask generation...');

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful assistant that breaks down tasks into smaller sub-tasks in JSON format. Always respond with valid JSON only.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );

      console.log('Groq API response received');

      const content = response.data.choices[0].message.content;
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      
      if (jsonMatch) {
        const subtasks = JSON.parse(jsonMatch[0]);
        console.log(`Generated ${subtasks.length} subtasks`);
        return subtasks;
      }
      
      console.warn('No JSON found in response');
      return [];
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check configuration.');
      }
      
      if (error.response?.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      
      throw new Error(error.response?.data?.error?.message || 'Failed to generate sub-tasks. Please try again.');
    }
  }

  async analyzeSprint(tasks) {
    try {
      const taskSummary = tasks.map(t => ({
        title: t.title,
        status: t.status,
        priority: t.priority,
        dueDate: t.dueDate,
        estimatedTime: t.estimatedTime
      }));

      const prompt = `Analyze the following sprint tasks and provide:
1. Overall sprint health (percentage)
2. Potential blockers or risks
3. Recommendations for improvement
4. Task distribution analysis

Tasks: ${JSON.stringify(taskSummary, null, 2)}

Provide your analysis in a structured format with clear sections.`;

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are an expert project manager analyzing sprint performance and providing actionable insights.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1500
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      throw new Error('Failed to analyze sprint');
    }
  }

  async detectBlockers(task) {
    try {
      const prompt = `Analyze this task for potential blockers or issues:

Title: ${task.title}
Description: ${task.description}
Status: ${task.status}
Due Date: ${task.dueDate}
Estimated Time: ${task.estimatedTime}h
Actual Time: ${task.actualTime}h

Identify:
1. Potential blockers or risks
2. Whether the task is at risk of delay
3. Suggested actions to mitigate issues

Format response as JSON with keys: blockers (array), atRisk (boolean), suggestions (array)`;

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a project risk analyzer that identifies blockers and provides mitigation strategies in JSON format.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.6,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const content = response.data.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return { blockers: [], atRisk: false, suggestions: [] };
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      throw new Error('Failed to detect blockers');
    }
  }

  async generateProjectSummary(project, tasks) {
    try {
      const taskStats = {
        total: tasks.length,
        todo: tasks.filter(t => t.status === 'todo').length,
        inProgress: tasks.filter(t => t.status === 'in-progress').length,
        done: tasks.filter(t => t.status === 'done').length,
        overdue: tasks.filter(t => t.isOverdue).length
      };

      const prompt = `Generate a comprehensive project summary:

Project: ${project.name}
Description: ${project.description}
Status: ${project.status}

Task Statistics:
- Total Tasks: ${taskStats.total}
- To Do: ${taskStats.todo}
- In Progress: ${taskStats.inProgress}
- Completed: ${taskStats.done}
- Overdue: ${taskStats.overdue}

Provide:
1. Executive summary
2. Progress analysis
3. Key achievements
4. Areas of concern
5. Next steps recommendations`;

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a project management expert providing clear, actionable project summaries.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1500
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      throw new Error('Failed to generate project summary');
    }
  }

  async suggestTaskPriority(taskTitle, taskDescription, projectContext) {
    try {
      const prompt = `Based on the task details and project context, suggest an appropriate priority level:

Task: ${taskTitle}
Description: ${taskDescription}
Project Context: ${projectContext}

Respond with only one word: low, medium, high, or critical`;

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a task prioritization expert.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.5,
          max_tokens: 50
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const priority = response.data.choices[0].message.content.trim().toLowerCase();
      return ['low', 'medium', 'high', 'critical'].includes(priority) ? priority : 'medium';
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      return 'medium';
    }
  }
}

module.exports = new AIService();
