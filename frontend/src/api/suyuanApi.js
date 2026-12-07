import { huoquQuanbuQukuai } from "./jiedianApi.js";
import { JUESE_ZIDIAN, HUANJIE_ZIDIAN } from "../peizhi/jueseZidian.js";

function jiexiKuaiNeiShuju(qukuai) {
  let shuju = qukuai.data;
  if (typeof shuju === "string") {
    try {
      shuju = JSON.parse(shuju);
    } catch {
      return null;
    }
  }
  return shuju && typeof shuju === "object" ? shuju : null;
}

export async function chaxunSuyuanLian(suyuanMa) {
  const jueseLiebiao = Object.keys(JUESE_ZIDIAN);
  const jieguoLiebiao = await Promise.allSettled(jueseLiebiao.map((juese) => huoquQuanbuQukuai(juese)));
  const shijianBiaoji = new Map();

  for (let xuHao = 0; xuHao < jueseLiebiao.length; xuHao++) {
    if (jieguoLiebiao[xuHao].status !== "fulfilled" || !Array.isArray(jieguoLiebiao[xuHao].value)) {
      continue;
    }
    const juese = jueseLiebiao[xuHao];
    for (const qukuai of jieguoLiebiao[xuHao].value) {
      const shuju = jiexiKuaiNeiShuju(qukuai);
      if (!shuju || shuju.suyuanMa !== suyuanMa) {
        continue;
      }
      const biaoshi = `${qukuai.index}-${qukuai.hash}`;
      if (shijianBiaoji.has(biaoshi)) {
        continue;
      }
      shijianBiaoji.set(biaoshi, {
        qukuaiGaoDu: qukuai.index,
        hash: qukuai.hash,
        shijian: qukuai.timestamp,
        juese: shuju.caozuoJuese,
        huanjie: shuju.huanjie,
        huanjieMingcheng: HUANJIE_ZIDIAN[shuju.huanjie] || shuju.huanjie,
        shangpinMingcheng: shuju.shangpinMingcheng,
        didian: shuju.didian,
        laiyuanJiedian: JUESE_ZIDIAN[juese] ? JUESE_ZIDIAN[juese].mingcheng : juese
      });
    }
  }

  return [...shijianBiaoji.values()].sort((a, b) => a.qukuaiGaoDu - b.qukuaiGaoDu);
}