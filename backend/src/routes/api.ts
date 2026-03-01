import { FastifyInstance } from 'fastify';
import { DatabaseManager } from '../database/database';
import { AnalysisService } from '../services/analysis-service';
import { DrillingData } from '../models/drilling-data';

const db = DatabaseManager.getInstance().getDatabase();
const analysisService = new AnalysisService();

/**
 * API 路由定义
 */
export async function registerRoutes(app: FastifyInstance) {
  
  // 健康检查
  app.get('/health', async () => {
    return { 
      status: 'ok', 
      service: 'QDrillOps',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    };
  });

  // 获取井列表
  app.get('/api/wells', async () => {
    const wells = db.prepare('SELECT * FROM wells ORDER BY created_at DESC').all();
    return { wells };
  });

  // 创建新井
  app.post('/api/wells', async (request, reply) => {
    const { wellId, wellName, latitude, longitude, targetDepth, formation, operator } = request.body as any;
    
    try {
      const stmt = db.prepare(`
        INSERT INTO wells (well_id, well_name, latitude, longitude, target_depth, current_depth, formation, operator, start_date)
        VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)
      `);
      
      stmt.run(wellId, wellName, latitude, longitude, targetDepth, formation, operator, new Date().toISOString());
      
      return { success: true, wellId };
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({ error: 'Failed to create well' });
    }
  });

  // 接收实时钻井数据
  app.post('/api/drilling-data', async (request, reply) => {
    const rawData = request.body as DrillingData;
    
    try {
      // 分析数据
      const analyzedData = analysisService.analyzeData(rawData);
      
      // 存储到数据库
      const stmt = db.prepare(`
        INSERT INTO drilling_data (
          id, well_id, timestamp, weight_on_bit, torque, rotary_speed,
          pump_pressure, flow_rate, depth, rate_of_penetration,
          mud_density, mud_viscosity, hook_load, standpipe_pressure,
          status, alerts, recommendations
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      stmt.run(
        analyzedData.id,
        analyzedData.wellId,
        analyzedData.timestamp.toISOString(),
        analyzedData.weightOnBit,
        analyzedData.torque,
        analyzedData.rotarySpeed,
        analyzedData.pumpPressure,
        analyzedData.flowRate,
        analyzedData.depth,
        analyzedData.rateOfPenetration,
        analyzedData.mudDensity,
        analyzedData.mudViscosity,
        analyzedData.hookLoad,
        analyzedData.standpipePressure,
        analyzedData.status,
        JSON.stringify(analyzedData.alerts),
        JSON.stringify(analyzedData.recommendations)
      );
      
      return { 
        success: true, 
        status: analyzedData.status,
        alerts: analyzedData.alerts,
        recommendations: analyzedData.recommendations
      };
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({ error: 'Failed to process drilling data' });
    }
  });

  // 获取特定井的最新数据
  app.get('/api/wells/:wellId/latest', async (request, reply) => {
    const { wellId } = request.params as { wellId: string };
    
    const latestData = db.prepare(`
      SELECT * FROM drilling_data 
      WHERE well_id = ? 
      ORDER BY timestamp DESC 
      LIMIT 1
    `).get(wellId);
    
    if (!latestData) {
      return reply.status(404).send({ error: 'No data found for this well' });
    }
    
    return { data: latestData };
  });

  // 获取井的历史数据（最近100条）
  app.get('/api/wells/:wellId/history', async (request, reply) => {
    const { wellId } = request.params as { wellId: string };
    
    const history = db.prepare(`
      SELECT * FROM drilling_data 
      WHERE well_id = ? 
      ORDER BY timestamp DESC 
      LIMIT 100
    `).all(wellId);
    
    return { history };
  });
}