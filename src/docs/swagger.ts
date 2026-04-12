import { Express } from 'express';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Farm API',
      version: '1.0.0',
      description: 'API para gerenciamento de fazenda (usuarios, funcionarios e animais).',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local',
      },
    ],
    tags: [
      { name: 'Users', description: 'Operacoes de usuarios' },
      { name: 'Employees', description: 'Operacoes de funcionarios' },
      { name: 'Animals', description: 'Operacoes de animais' },
    ],
    components: {
      schemas: {
        UserInput: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Joao Silva' },
            email: { type: 'string', format: 'email', example: 'joao@farm.com' },
            password: { type: 'string', example: '123456' },
          },
        },
        EmployeeInput: {
          type: 'object',
          required: ['name', 'role', 'cpf', 'hireDate'],
          properties: {
            name: { type: 'string', example: 'Maria Souza' },
            role: { type: 'string', example: 'Veterinaria' },
            cpf: { type: 'string', example: '12345678901' },
            phone: { type: 'string', example: '11999998888' },
            salary: { type: 'number', example: 3500 },
            hireDate: { type: 'string', format: 'date-time', example: '2026-01-10T00:00:00.000Z' },
            isActive: { type: 'boolean', example: true },
          },
        },
        AnimalInput: {
          type: 'object',
          required: ['tagId', 'species', 'sex', 'birthDate', 'weightKg'],
          properties: {
            tagId: { type: 'string', example: 'BR-0001' },
            name: { type: 'string', example: 'Estrela' },
            species: {
              type: 'string',
              enum: ['bovino', 'suino', 'ovino', 'caprino', 'equino', 'aves', 'outro'],
              example: 'bovino',
            },
            sex: { type: 'string', enum: ['M', 'F'], example: 'F' },
            birthDate: { type: 'string', format: 'date-time', example: '2024-09-01T00:00:00.000Z' },
            weightKg: { type: 'number', example: 210.5 },
            status: {
              type: 'string',
              enum: ['ativo', 'tratamento', 'vendido', 'morto'],
              example: 'ativo',
            },
            pasture: { type: 'string', example: 'Pasto Norte' },
            notes: { type: 'string', example: 'Vacinada em dia.' },
          },
        },
      },
    },
    paths: {
      '/api/users': {
        post: {
          tags: ['Users'],
          summary: 'Criar usuario',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UserInput' },
              },
            },
          },
          responses: {
            '201': { description: 'Usuario criado' },
            '400': { description: 'Erro de validacao' },
          },
        },
      },
      '/api/employees': {
        post: {
          tags: ['Employees'],
          summary: 'Criar funcionario',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/EmployeeInput' },
              },
            },
          },
          responses: {
            '201': { description: 'Funcionario criado' },
            '400': { description: 'Erro de validacao' },
          },
        },
        get: {
          tags: ['Employees'],
          summary: 'Listar funcionarios',
          responses: {
            '200': { description: 'Lista de funcionarios' },
          },
        },
      },
      '/api/employees/{id}': {
        get: {
          tags: ['Employees'],
          summary: 'Buscar funcionario por id',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            '200': { description: 'Funcionario encontrado' },
            '404': { description: 'Funcionario nao encontrado' },
          },
        },
        put: {
          tags: ['Employees'],
          summary: 'Atualizar funcionario',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/EmployeeInput' },
              },
            },
          },
          responses: {
            '200': { description: 'Funcionario atualizado' },
            '404': { description: 'Funcionario nao encontrado' },
          },
        },
        delete: {
          tags: ['Employees'],
          summary: 'Remover funcionario',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            '204': { description: 'Funcionario removido' },
            '404': { description: 'Funcionario nao encontrado' },
          },
        },
      },
      '/api/animals': {
        post: {
          tags: ['Animals'],
          summary: 'Cadastrar animal',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AnimalInput' },
              },
            },
          },
          responses: {
            '201': { description: 'Animal criado' },
            '400': { description: 'Erro de validacao' },
          },
        },
        get: {
          tags: ['Animals'],
          summary: 'Listar animais',
          responses: {
            '200': { description: 'Lista de animais' },
          },
        },
      },
      '/api/animals/{id}': {
        get: {
          tags: ['Animals'],
          summary: 'Buscar animal por id',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            '200': { description: 'Animal encontrado' },
            '404': { description: 'Animal nao encontrado' },
          },
        },
        put: {
          tags: ['Animals'],
          summary: 'Atualizar animal',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AnimalInput' },
              },
            },
          },
          responses: {
            '200': { description: 'Animal atualizado' },
            '404': { description: 'Animal nao encontrado' },
          },
        },
        delete: {
          tags: ['Animals'],
          summary: 'Remover animal',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            '204': { description: 'Animal removido' },
            '404': { description: 'Animal nao encontrado' },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Express): void => {
  app.get('/api-docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
