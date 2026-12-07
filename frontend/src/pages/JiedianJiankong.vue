<script setup>
import { ref, onMounted, watch } from "vue";
import { ElMessage } from "element-plus";
import { xunjianQuanwang, jiaoyanQukuailian, tongbuJiedian } from "../api/jiedianApi.js";
import { JUESE_ZIDIAN } from "../peizhi/jueseZidian.js";
import { jiequHash } from "../gongju/syGeshihua.js";
import { huoquShuaxinXinhao } from "../gongju/syShuaxinTongzhi.js";

const jiedianLiebiao = ref([]);
const jiazaiZhong = ref(false);

async function shuaxinQuanwang() {
  jiazaiZhong.value = true;
  try {
    jiedianLiebiao.value = await xunjianQuanwang();
  } catch {
    jiedianLiebiao.value = [];
  } finally {
    jiazaiZhong.value = false;
  }
}

async function jiaoyanJiedian(juese) {
  try {
    const jieguo = await jiaoyanQukuailian(juese);
    if (jieguo.valid) {
      ElMessage.success(`${JUESE_ZIDIAN[juese].mingcheng}：链条校验通过`);
    } else {
      ElMessage.error(`${JUESE_ZIDIAN[juese].mingcheng}：${jieguo.error || jieguo.message || "链条校验异常"}`);
    }
  } catch (cuowu) {
    ElMessage.error(cuowu.message);
  }
}

async function tongbuJiedianCaozuo(juese) {
  try {
    const jieguo = await tongbuJiedian(juese);
    ElMessage.success(`${JUESE_ZIDIAN[juese].mingcheng}：${jieguo.message}`);
    setTimeout(shuaxinQuanwang, 1000);
  } catch (cuowu) {
    ElMessage.error(cuowu.message);
  }
}

watch(huoquShuaxinXinhao(), () => shuaxinQuanwang());
onMounted(shuaxinQuanwang);
</script>

<template>
  <el-card v-loading="jiazaiZhong">
    <template #header>
      <div class="kaopian-toubu">
        <span class="kaopian-biaoti">节点监控</span>
        <el-button type="primary" @click="shuaxinQuanwang">刷新全网状态</el-button>
      </div>
    </template>

    <el-empty v-if="!jiedianLiebiao.length" description="暂无节点数据" />

    <el-row :gutter="16">
      <el-col v-for="jiedian in jiedianLiebiao" :key="jiedian.juese" :span="8">
        <el-card shadow="hover" class="jiedian-kaopian">
          <template #header>
            <div class="kaopian-toubu">
              <span>{{ JUESE_ZIDIAN[jiedian.juese].mingcheng }}</span>
              <el-tag v-if="jiedian.zaixian" :type="jiedian.valid ? 'success' : 'danger'" size="small">
                {{ jiedian.valid ? "校验正常" : "校验异常" }}
              </el-tag>
              <el-tag v-else type="info" size="small">离线</el-tag>
            </div>
          </template>

          <template v-if="jiedian.zaixian">
            <el-descriptions :column="1" size="small" border>
              <el-descriptions-item label="API 地址">{{ jiedian.apiPort ? `127.0.0.1:${jiedian.apiPort}` : "-" }}</el-descriptions-item>
              <el-descriptions-item label="区块高度">{{ jiedian.blockCount }}</el-descriptions-item>
              <el-descriptions-item label="邻居节点">{{ jiedian.peerCount }} 个</el-descriptions-item>
              <el-descriptions-item label="最新哈希">{{ jiequHash(jiedian.latestHash) }}</el-descriptions-item>
            </el-descriptions>
            <div class="anniu-qu">
              <el-button size="small" @click="jiaoyanJiedian(jiedian.juese)">校验链条</el-button>
              <el-button size="small" type="warning" @click="tongbuJiedianCaozuo(jiedian.juese)">触发同步</el-button>
            </div>
          </template>

          <el-alert v-else type="error" :closable="false" :title="`节点离线（${jiedian.juese}）`" :description="jiedian.cuowu" />
        </el-card>
      </el-col>
    </el-row>
  </el-card>
</template>

<style scoped>
.kaopian-toubu {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.kaopian-biaoti {
  font-size: 16px;
  font-weight: 600;
}
.jiedian-kaopian {
  margin-bottom: 16px;
}
.anniu-qu {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
}
</style>