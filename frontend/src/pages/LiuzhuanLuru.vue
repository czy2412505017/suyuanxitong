<script setup>
import { ref, watch } from "vue";
import { ElMessage } from "element-plus";
import { waKuangShanglian } from "../api/jiedianApi.js";
import { JUESE_ZIDIAN, JUESE_LIEBIAO, HUANJIE_ZIDIAN } from "../peizhi/jueseZidian.js";
import { fabuShuaxinTongzhi } from "../gongju/syShuaxinTongzhi.js";

const biaodan = ref({
  juese: "gongyingshang",
  suyuanMa: "FTP-2026-0001",
  shangpinMingcheng: "澳洲进口成人奶粉",
  huanjie: "chuchang_beian",
  didian: "墨尔本工厂"
});
const tijiaoZhong = ref(false);
const huanjieXuanxiang = Object.entries(HUANJIE_ZIDIAN).map(([zhi, mingcheng]) => ({ zhi, mingcheng }));

watch(
  () => biaodan.value.juese,
  (xinJuese) => {
    const jiedian = JUESE_ZIDIAN[xinJuese];
    if (!jiedian) return;
    biaodan.value.huanjie = jiedian.morenHuanjie;
    biaodan.value.didian = jiedian.morenDidian;
  }
);

async function tijiaoShanglian() {
  if (!biaodan.value.suyuanMa || !biaodan.value.shangpinMingcheng) {
    ElMessage.warning("请填写溯源码和商品名称");
    return;
  }
  tijiaoZhong.value = true;
  try {
    const xinQukuai = await waKuangShanglian(biaodan.value.juese, {
      suyuanMa: biaodan.value.suyuanMa,
      shangpinMingcheng: biaodan.value.shangpinMingcheng,
      huanjie: biaodan.value.huanjie,
      caozuoJuese: biaodan.value.juese,
      didian: biaodan.value.didian
    });
    ElMessage.success(`上链成功！区块 #${xinQukuai.index}，hash: ${xinQukuai.hash}`);
    fabuShuaxinTongzhi();
  } catch (cuowu) {
    ElMessage.error(cuowu.message);
  } finally {
    tijiaoZhong.value = false;
  }
}
</script>

<template>
  <el-card>
    <template #header>
      <span class="kaopian-biaoti">流转录入</span>
    </template>

    <el-form :model="biaodan" label-width="110px" style="max-width: 560px">
      <el-form-item label="目标节点">
        <el-select v-model="biaodan.juese" style="width: 100%">
          <el-option v-for="jiedian in JUESE_LIEBIAO" :key="jiedian.juese" :value="jiedian.juese" :label="`${jiedian.mingcheng}（${jiedian.apiDizhi}）`" />
        </el-select>
      </el-form-item>
      <el-form-item label="溯源码">
        <el-input v-model="biaodan.suyuanMa" placeholder="如 FTP-2026-0001" />
      </el-form-item>
      <el-form-item label="商品名称">
        <el-input v-model="biaodan.shangpinMingcheng" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="流转环节">
        <el-select v-model="biaodan.huanjie" style="width: 100%">
          <el-option v-for="xiang in huanjieXuanxiang" :key="xiang.zhi" :value="xiang.zhi" :label="`${xiang.mingcheng}（${xiang.zhi}）`" />
        </el-select>
      </el-form-item>
      <el-form-item label="操作地点">
        <el-input v-model="biaodan.didian" placeholder="请输入操作地点" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="tijiaoZhong" @click="tijiaoShanglian">挖矿上链</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<style scoped>
.kaopian-biaoti {
  font-size: 16px;
  font-weight: 600;
}
</style>