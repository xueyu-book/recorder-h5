<template>
  <div class="print-page">
    <!-- 语言切换按钮 - 固定右上角 -->
    <div class="language-switch" @click="toggleLanguage" style="font-size: 34px;">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" fill="currentColor" />
      </svg>
    </div>
    <!-- 图片展示区域 -->
    <div class="image-container">
      <img v-if="imageUrl" :src="imageUrl" class="print-image" alt="print image" />
      <div v-else class="no-image">
        {{ i18n.noImage }}
      </div>
      <!-- 长按保存提示 -->
      <div v-if="imageUrl" class="save-hint">{{ i18n.longPressToSave }}</div>
    </div>
    <!-- 底部按钮区域 -->
    <div class="action-bar">
      <button type="button" class="back-btn" @click="goBack">{{ i18n.back }}</button>
      <button type="button" class="print-btn" :disabled="!imageUrl || isPrinting" @click="handlePrint">
        <span v-if="isPrinting" class="loading-spinner" />
        <span v-else>{{ i18n.print }}</span>
      </button>
    </div>
    <!-- 打印中弹窗 -->
    <div class="print-dialog-overlay" v-if="showPrintDialog">
      <div class="print-dialog">
        <div class="print-icon">
          <div class="printer-animation" />
        </div>
        <div class="print-text">{{ i18n.printing }}</div>
        <button type="button" class="dialog-back-btn" @click="goBack">{{ i18n.back }}</button>
      </div>
    </div>
    <!-- Toast 提示 -->
    <div v-if="toastMessage" class="toast">{{ toastMessage }}</div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import { printPhoto } from '@/services/home';

export default {
  name: 'PrintPage',
  data() {
    return {
      imageUrl: '',
      machineId: '',
      isPrinting: false,
      showPrintDialog: false,
      toastMessage: '',
    };
  },
  computed: {
    ...mapGetters([
      'languageInfo',
      'language',
    ]),
    // 国际化文本
    i18n() {
      const printPage = this.languageInfo?.printPage || {};
      const getText = (key) => printPage[key]?.[this.language] || printPage[key]?.china || key;
      return {
        noImage: getText('noImage'),
        back: getText('back'),
        print: getText('print') || '打印',
        printing: getText('printing') || '打印中...',
        printFailed: getText('printFailed') || '打印失败，请重试',
        longPressToSave: getText('longPressToSave') || '长按图片可保存',
      };
    },
  },
  mounted() {
    // 从路由参数获取图片 URL 和 machineId
    this.imageUrl = this.$route.query.imageUrl || '';
    this.machineId = this.$route.query.machineId || '';
  },
  methods: {
    // 切换语言（中文 <-> 英文）
    toggleLanguage() {
      const newLang = this.language === 'china' ? 'english' : 'china';
      this.$store.dispatch('toggleLanguage', newLang);
    },
    // Toast 提示方法
    showToast(message, duration = 2000) {
      this.toastMessage = message;
      setTimeout(() => {
        this.toastMessage = '';
      }, duration);
    },
    // 返回上一页，带上 machineId
    goBack() {
      this.$router.push({
        path: '/home',
        query: this.machineId ? { machineId: this.machineId } : {},
      });
    },
    // 打印图片
    async handlePrint() {
      if (!this.imageUrl || this.isPrinting) return;

      this.isPrinting = true;
      try {
        const res = await printPhoto({
          eqId: this.machineId,
          imageUrl: this.imageUrl,
        });
        console.log('打印接口返回:', res);
        // 调用成功后显示弹窗
        this.showPrintDialog = true;
      } catch (error) {
        console.error('打印失败:', error);
        this.showToast(this.i18n.printFailed);
      } finally {
        this.isPrinting = false;
      }
    },
  },
};
</script>

<style lang="less" scoped>
.print-page {
  box-sizing: border-box;
  min-height: 100vh;
  padding: 30px;
  padding-top: 100px; // 给语言切换按钮留出空间
  padding-bottom: constant(safe-area-inset-bottom); // iOS < 11.2
  padding-bottom: env(safe-area-inset-bottom); // iOS >= 11.2
  background: #f5f5f5;

  // 语言切换按钮 - 固定右上角
  .language-switch {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 50%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
    cursor: pointer;
    transition: all 0.3s;
    &:active {
      transform: scale(0.95);
      background: rgba(240, 240, 240, 0.95);
    }
    svg {
      width: 36px;
      height: 36px;
      color: #333;
    }
  }

  // 图片展示区域
  .image-container {
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
    background: #fff;
    border-radius: 20px;
    padding: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    box-sizing: border-box;

    .print-image {
      width: 100%;
      height: auto;
      display: block;
    }

    .no-image {
      text-align: center;
      padding: 100px 0;
      color: #999;
      font-size: 28px;
    }

    // 长按保存提示
    .save-hint {
      text-align: center;
      margin-top: 20px;
      color: #999;
      font-size: 24px;
    }
  }

  // 底部按钮区域
  .action-bar {
    position: fixed;
    bottom: 60px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 30px;
    z-index: 100;

    .back-btn,
    .print-btn {
      width: 200px;
      height: 80px;
      border: none;
      border-radius: 40px;
      font-size: 28px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .back-btn {
      background: #f5f5f5;
      color: #666;
      border: 2px solid #ddd;

      &:active {
        background: #eee;
      }
    }

    .print-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;

      &:active:not(:disabled) {
        transform: scale(0.98);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }

  // 打印中弹窗
  .print-dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;

    .print-dialog {
      width: 500px;
      background: #fff;
      border-radius: 20px;
      padding: 40px 30px;
      text-align: center;

      .print-icon {
        margin-bottom: 30px;

        .printer-animation {
          width: 80px;
          height: 80px;
          margin: 0 auto;
          border: 4px solid #667eea;
          border-top-color: #764ba2;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
      }

      .print-text {
        font-size: 32px;
        color: #333;
        margin-bottom: 40px;
      }

      .dialog-back-btn {
        width: 200px;
        height: 80px;
        background: #0066cc;
        border: none;
        border-radius: 40px;
        color: #fff;
        font-size: 28px;
        cursor: pointer;
        transition: all 0.3s;

        &:active {
          transform: scale(0.98);
          background: #0055aa;
        }
      }
    }
  }

  // Toast 提示样式
  .toast {
    position: fixed;
    top: 50%;
    left: 50%;
    z-index: 9999;
    padding: 20px 40px;
    color: #fff;
    font-size: 28px;
    line-height: 1.4;
    text-align: center;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 10px;
    transform: translate(-50%, -50%);
  }
}

// 旋转动画
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// 按钮 loading 状态
.loading-spinner {
  display: inline-block;
  width: 24px;
  height: 24px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
</style>
