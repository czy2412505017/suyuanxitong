<script setup>
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { chaxunSuyuanLian } from "../api/suyuanApi.js";
import { JUESE_ZIDIAN } from "../peizhi/jueseZidian.js";
import { geshihuaShijian, jiequHash } from "../gongju/syGeshihua.js";

const suyuanMa = ref("FTP-2026-0001");
const shijianLiebiao = ref([]);
const chaxunZhong = ref(false);
const yiChaxun = ref(false);

async function zhixingChaxun() {
  if (!suyuanMa.value.trim()) {
    ElMessage.warning("请输入溯源码");
    return;
  }
  chaxunZhong.value = true;
  try {
    shijianLiebiao.value = await chaxunSuyuanLian(suyuanMa.value.trim());
    yiChaxun.value = true;
    if (!shijianLiebiao.value.length) {
      ElMessage.info("未查询到该溯源码的链上记录");
    }
  } catch (cuowu) {
    ElMessage.error(cuowu.message);
  } finally {
    chaxunZhong.value = false;
  }
}
</script>

<template>
  <el-card>
    <template #header>
      <span class="kaopian-biaoti">溯源查询</span>
    </template>

    <div class="sousuo-qu">
      <el-input v-model="suyuanMa" placeholder="请输入溯源码，如 FTP-2026-0001" clearable @keyup.enter="zhixingChaxun" style="max-width: 360px" />
      <el-button type="primary" :loading="chaxunZhong" @click="zhixingChaxun">查询溯源链</el-button>
    </div>

    <el-empty v-if="yiChaxun && !shijianLiebiao.length" description="该溯源码暂无链上流转记录" />

    <el-timeline v-if="shijianLiebiao.length" class="shijian-qu">
      <el-timeline-item
        v-for="(shijian, xuHao) in shijianLiebiao"
        :key="`${shijian.qukuaiGaoDu}-${xuHao}`"
        :timestamp="geshihuaShijian(shijian.shijian)"
        :type="xuHao === shijianLiebiao.length - 1 ? 'success' : 'primary'"
        placement="top"
      >
        <el-card shadow="never">
          <div class="shijian-biaoti">
            <span class="shijian-huanjie">{{ shijian.huanjieMingcheng }}</span>
            <el-tag size="small">{{ JUESE_ZIDIAN[shijian.juese]?.mingcheng || shijian.juese }}</el-tag>
          </div>
          <el-descriptions :column="2" size="small" class="shijian-xiangqing">
            <el-descriptions-item label="商品">{{ shijian.shangpinMingcheng }}</el-descriptions-item>
            <el-descriptions-item label="地点">{{ shijian.didian }}</el-descriptions-item>
            <el-descriptions-item label="区块">#{{ shijian.qukuaiGaoDu }}</el-descriptions-item>
            <el-descriptions-item label="哈希">{{ jiequHash(shijian.hash) }}</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-timeline-item>
    </el-timeline>
  </el-card>
</template>

<style scoped>
.kaopian-biaoti {
  font-size: 16px;
  font-weight: 600;
}
.sousuo-qu {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.shijian-qu {
  padding-left: 4px;
}
.shijian-biaoti {
  display: flex;
  align-items: center;
  gap: 10px;
}
.shijian-huanjie {
  font-weight: 600;
}
.shijian-xiangqing {
  margin-top: 10px;
}
</style>