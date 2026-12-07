import { getRequest, postRequest } from "./syQingqiu.js";

const HOUDUAN_DIZHI = "http://127.0.0.1:3000/api";

export function huoquShangpinLiebiao(canshu) {
  const chaxun = new URLSearchParams(canshu || {}).toString();
  return getRequest(`${HOUDUAN_DIZHI}/shangpin${chaxun ? `?${chaxun}` : ""}`);
}

export function huoquShangpinXiangqing(shangpinId) {
  return getRequest(`${HOUDUAN_DIZHI}/shangpin/${shangpinId}`);
}

export function chuangjianShangpin(shuju) {
  return postRequest(`${HOUDUAN_DIZHI}/shangpin`, shuju);
}

export function huoquShangpinSuyuan(suyuanMa) {
  return getRequest(`${HOUDUAN_DIZHI}/shangpin/${suyuanMa}/suyuan`);
}