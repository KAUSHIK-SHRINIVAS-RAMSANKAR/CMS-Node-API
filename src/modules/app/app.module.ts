import { CoreModule } from '@app/core/core.module';
import { AppController } from '@app/modules/app/app.controller';
import { AppService } from '@app/modules/app/app.service';
import { Module } from '@nestjs/common';
import { NodesModule } from '../nodes/nodes.module';

@Module({
  imports: [CoreModule,NodesModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
