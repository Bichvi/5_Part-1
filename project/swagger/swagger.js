const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Supplier & Product Management API',
            version: '1.0.0',
            description: 'API documentation for Node.js MVC CRUD Application - Supplier & Product Management System',
        },
        servers: [
            {
                url: process.env.NODE_ENV === 'production' 
                    ? 'https://your-domain.com' 
                    : `http://localhost:${process.env.PORT || 3000}`,
                description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server',
            },
        ],
        components: {
            schemas: {
                Supplier: {
                    type: 'object',
                    required: ['name', 'address', 'phone'],
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'Auto-generated MongoDB ObjectId'
                        },
                        name: {
                            type: 'string',
                            description: 'Supplier name',
                            example: 'Công ty TNHH ABC'
                        },
                        address: {
                            type: 'string',
                            description: 'Supplier address',
                            example: '123 Đường Nguyễn Văn Cừ, Quận 5, TP.HCM'
                        },
                        phone: {
                            type: 'string',
                            description: 'Supplier phone number',
                            example: '0123456789'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Creation timestamp'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp'
                        }
                    }
                },
                Product: {
                    type: 'object',
                    required: ['name', 'price', 'quantity', 'supplierId'],
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'Auto-generated MongoDB ObjectId'
                        },
                        name: {
                            type: 'string',
                            description: 'Product name',
                            example: 'Laptop Dell Inspiron 15'
                        },
                        price: {
                            type: 'number',
                            description: 'Product price in VND',
                            example: 15000000
                        },
                        quantity: {
                            type: 'integer',
                            description: 'Product quantity in stock',
                            example: 50
                        },
                        supplierId: {
                            type: 'string',
                            description: 'Reference to Supplier ObjectId',
                            example: '60d5ecb54b24a1b8c8c8c8c8'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Creation timestamp'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp'
                        }
                    }
                },
                Error: {
                    type: 'object',
                    properties: {
                        status: {
                            type: 'integer',
                            description: 'HTTP status code'
                        },
                        message: {
                            type: 'string',
                            description: 'Error message'
                        }
                    }
                }
            }
        }
    },
    apis: ['./routes/*.js', './app.js'], // paths to files containing OpenAPI definitions
};

const specs = swaggerJsdoc(options);

module.exports = {
    swaggerUi,
    specs
};