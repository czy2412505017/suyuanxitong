import { getRequest, postRequest } from "./syQingqiu.js";

const HOUDUAN_DIZHI = "http://127.0.0.1:3000/api";

export function huoquDanzhengLiebiao(canshu) {
  const chaxun = new URLSearchParams(canshu || {}).toString();
  return getRequest(`${HOUDUAN_DIZHI}/danzheng${chaxun ? `?${chaxun}` : ""}`);
}

export function huoquDanzhengXiangqing(danzhengId) {
  return getRequest(`${HOUDUAN_DIZHI}/danzheng/${danzhengId}`);
}

export function chuangjianDanzheng(shuju) {
  return postRequest(`${HOUDUAN_DIZHI}/danzheng`, shuju);
}

export function tijiaoDanzhengShanglian(danzhengId) {
  return postRequest(`${HOUDUAN_DIZHI}/danzheng/${danzhengId}/shanglian`);
}