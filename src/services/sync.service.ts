import { Tx } from '../types/data';
import { TxService } from './tx.service';
import { HoldingsService } from './holdings.service';

export const SyncService = {
  async initialPull() {
    const [tx, w2, w3] = await Promise.all([
      TxService.list(),
      HoldingsService.listWeb2(),
      HoldingsService.listWeb3(),
    ]);
    return { tx, w2, w3 };
  },
  // 后续可以实现：把本地未上传的草稿推送上去
  async pushDrafts(_drafts: { tx?: Tx[] } = {}) {
    return true;
  },
};