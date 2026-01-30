import { AbstractNodes } from '@app/modules/nodes/nodes.abstract';
import { NodesController } from '@app/modules/nodes/nodes.controller';
import { NodesService } from '@app/modules/nodes/nodes.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [NodesController],
  providers: [
    {
      provide: AbstractNodes,
      useClass: NodesService
    }
  ]
})
export class NodesModule {}
