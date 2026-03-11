import { ChildProcess, spawn } from 'child_process';
import { GatewayConfig, GatewayStatus, GatewayMessage } from '@localclaw/types';

export class GatewayManager {
  private process: ChildProcess | null = null;
  private config: GatewayConfig;
  private startTime: number = 0;

  constructor(config?: Partial<GatewayConfig>) {
    this.config = {
      port: 3001,
      host: 'localhost',
      maxConnections: 100,
      timeout: 30000,
      ...config,
    };
  }

  async start(): Promise<void> {
    if (this.process) {
      throw new Error('Gateway is already running');
    }

    return new Promise((resolve, reject) => {
      // Start OpenClaw Gateway
      // For now, we'll create a simple mock gateway process
      // In production, this would spawn the actual OpenClaw Gateway binary

      this.process = spawn('node', ['-e', `
        const http = require('http');
        const { Server } = require('socket.io');

        const server = http.createServer((req, res) => {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ status: 'ok', port: ${this.config.port} }));
        });

        const io = new Server(server, {
          cors: { origin: '*' }
        });

        io.on('connection', (socket) => {
          console.log('Client connected:', socket.id);

          socket.on('message', (data) => {
            // Echo back for now
            socket.emit('response', {
              id: data.id,
              success: true,
              data: { message: 'Gateway received' }
            });
          });

          socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
          });
        });

        server.listen(${this.config.port}, '${this.config.host}', () => {
          console.log('Gateway server started on port ${this.config.port}');
        });

        process.on('SIGTERM', () => {
          server.close();
          process.exit(0);
        });
      `], {
        stdio: ['ignore', 'pipe', 'pipe'],
      });

      this.startTime = Date.now();

      this.process.stdout?.on('data', (data) => {
        console.log(`[Gateway] ${data.toString()}`);
      });

      this.process.stderr?.on('data', (data) => {
        console.error(`[Gateway Error] ${data.toString()}`);
      });

      this.process.on('error', (error) => {
        reject(new Error(`Failed to start gateway: ${error.message}`));
      });

      this.process.on('exit', (code) => {
        console.log(`Gateway process exited with code ${code}`);
        this.process = null;
      });

      // Give it a moment to start
      setTimeout(() => {
        if (this.process && this.process.pid) {
          resolve();
        } else {
          reject(new Error('Gateway process failed to start'));
        }
      }, 1000);
    });
  }

  async stop(): Promise<void> {
    if (!this.process) {
      return;
    }

    return new Promise((resolve) => {
      const cleanup = () => {
        this.process = null;
        resolve();
      };

      this.process?.once('exit', cleanup);
      this.process?.kill('SIGTERM');

      // Force kill after 5 seconds
      setTimeout(() => {
        if (this.process) {
          this.process.kill('SIGKILL');
          cleanup();
        }
      }, 5000);
    });
  }

  async restart(): Promise<void> {
    await this.stop();
    await this.start();
  }

  getStatus(): GatewayStatus {
    return {
      running: this.process !== null,
      port: this.running ? this.config.port : undefined,
      uptime: this.startTime > 0 ? Date.now() - this.startTime : 0,
      memoryUsage: process.memoryUsage(),
    };
  }

  configure(config: Partial<GatewayConfig>): void {
    this.config = { ...this.config, ...config };
  }

  getConfig(): GatewayConfig {
    return { ...this.config };
  }

  private get running(): boolean {
    return this.process !== null && this.process.pid !== undefined;
  }
}
