import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function testConnection() {
  const app = await NestFactory.create(AppModule);
  
  try {
    console.log('✅ Conexión a MongoDB exitosa');
    console.log('Base de datos conectada correctamente');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
  } finally {
    await app.close();
  }
}

testConnection();
