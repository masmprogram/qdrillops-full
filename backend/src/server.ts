import Fastify from 'fastify';
import { registerRoutes } from './routes/index';
import { setupResponseWrapper } from './middleware/response-wrapper';
import { setupRateLimit } from './middleware/rate-limit';
import { setupPagination } from './middleware/pagination';

// 初始化 Fastify 应用（针对微型服务器优化）
const app = Fastify({
  logger: true,
  // 限制请求体大小，节省内存
  bodyLimit: 2 * 1024 * 1024, // 2MB
  // 禁用不必要的功能
  disableRequestLogging: false,
  // 连接限制
  maxRequestsPerSocket: 100,
});

// 设置中间件
setupResponseWrapper(app);
setupRateLimit(app);
setupPagination(app);

// 健康检查路由
app.get('/health', async () => {
  return { 
    code: 200,
    message: 'Service is healthy',
    data: {
      service: 'QDrillOps',
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
});

// API根路径健康检查
app.get('/api/v1/health', async () => {
  return { 
    code: 200,
    message: 'API is healthy',
    data: {
      service: 'QDrillOps API',
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
});

// 注册路由
registerRoutes(app);

// 错误处理
app.setErrorHandler((error, request, reply) => {
  app.log.error(error);
  reply.status(500).send({ 
    code: 500, 
    message: 'Internal Server Error',
    data: null
  });
});

// 启动服务器
const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3000');
    const host = process.env.HOST || '0.0.0.0';
    
    await app.listen({ port, host });
    console.log(`QDrillOps server running on http://${host}:${port}`);
    console.log('Service ready for petroleum drilling monitoring!');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

// 优雅关闭
process.on('SIGINT', async () => {
  console.log('Shutting down QDrillOps...');
  await app.close();
  process.exit(0);
});

start();