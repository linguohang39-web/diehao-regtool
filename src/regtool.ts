import type { ProxyPool } from "./types";

export interface RegtoolContext {
  overlayClass: string;
  /** 叠号里已存在的 Muse 账号别名（小写邮箱），用于导入去重提示 */
  existingMuseAliases: () => Set<string>;
  /** 把一个已激活账号导入叠号 Muse 列表；返回是否成功 */
  importMuseAccount: (email: string, hatchSess: string) => Promise<boolean>;
  /** 叠号自带代理池（订阅节点 + 手动代理），供注册机选节点 */
  proxyPools: () => ProxyPool[];
  rerender: () => void;
  close: () => void;
}
export async function refreshRegtool(_ctx: RegtoolContext): Promise<void> {}
export function renderRegtoolModal(ctx: RegtoolContext): string {
  return `<div class="${ctx.overlayClass}"><section class="modal" role="dialog" aria-labelledby="account-info-title">
    <h2 id="account-info-title">注册服务未接入</h2>
    <p class="modal-desc">请在「AI 助手」里选择 Muse，添加并登录你已有的账号。</p>
    <button type="button" id="close-account-info">返回</button>
  </section></div>`;
}
export function bindRegtoolEvents(ctx: RegtoolContext): void {
  document.getElementById("close-account-info")?.addEventListener("click", ctx.close);
}
