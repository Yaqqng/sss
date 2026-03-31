import { Injectable, Logger } from '@nestjs/common';
import { DbService } from '../../common/db.service';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);
  constructor(private readonly db: DbService) {}

  async logAdminAction(input: {
    adminUserId: string;
    action: string;
    targetType: string;
    targetId: string;
    beforeData?: unknown;
    afterData?: unknown;
  }) {
    // Persist into admin_audit_logs table.
    this.db.auditLogs.push({
      actor: input.adminUserId,
      action: input.action,
      targetType: input.targetType,
      targetId: input.targetId,
      at: new Date().toISOString(),
    });
    this.logger.log(`Audit: ${input.action} -> ${input.targetType}:${input.targetId}`);
    return { saved: true };
  }
}
