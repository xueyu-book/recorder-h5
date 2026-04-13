<template>
  <div class="mc-index">
    <!-- 语言切换按钮 - 固定右上角 -->
    <div class="language-switch" @click="toggleLanguage" style="font-size: 34px;">
      <svg t="1775318830380" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="846"><path d="M512 512m-512 0a512 512 0 1 0 1024 0 512 512 0 1 0-1024 0Z" fill="#000000" fill-opacity=".25" p-id="847" /><path d="M260 224C240.256 224 224 240.256 224 260v312C224 591.744 240.256 608 260 608H416v156c0 19.744 16.256 36 36 36h312c19.744 0 36-16.256 36-36v-312c0-19.744-16.256-36-36-36H608V260C608 240.256 591.744 224 572 224h-312z m471.36 3.36L671.36 287.36l-8.224 8.64 8.224 8.64 60 60 17.28-17.28-51.392-51.36 51.392-51.36-17.28-17.28z m-471.36 20.64h312c6.656 0 12 5.344 12 12v162.752l-4.864 5.248 16.864 16.864 5.248-4.864h162.752c6.656 0 12 5.344 12 12v312a11.968 11.968 0 0 1-12 12h-312a11.968 11.968 0 0 1-12-12v-162.752l4.864-5.248-16.864-16.864-5.248 4.864H260a11.968 11.968 0 0 1-12-12v-312c0-6.656 5.344-12 12-12z m144 60v24h-96v24h157.888c-2.624 28.64-24.192 55.68-50.24 78.016-11.84-7.008-23.264-15.104-31.52-24-9.6-10.336-15.008-20.8-15.008-32.256h-24c0 19.104 9.152 35.584 21.376 48.736 8.48 9.152 18.368 16.928 28.864 23.616-34.4 24.48-68.224 39.04-68.224 39.04l9.728 21.728s37.504-15.68 75.392-43.136c2.112-1.536 4.256-3.264 6.368-4.864 27.136 13.696 51.744 20.992 51.744 20.992l6.4-22.88s-17.184-5.44-37.888-15.008c26.432-24 48.736-54.112 51.008-89.984h34.112v-24h-96v-24h-24z m158.24 136.864l-16.864 16.512 17.248 17.248 16.512-16.864-16.896-16.896z m-33.376 33.376l-16.864 16.896 16.864 16.864 16.896-16.864-16.896-16.896z m64.896 32.64l-80.64 205.12h27.744l22.88-62.24h86.24l22.88 62.24h30.016l-80.64-205.12h-28.48zM495.136 512l-16.896 16.512 17.28 17.248 16.48-16.896-16.864-16.864z m111.744 22.88l34.88 96h-69.76l34.88-96z m-145.12 10.496l-16.896 16.864 16.896 16.896 16.864-16.896-16.864-16.864z m-181.12 113.984l-17.28 17.28 51.392 51.36-51.392 51.36 17.28 17.28 60-60 8.224-8.64-8.224-8.64-60-60z" fill="#FFFFFF" p-id="848" /></svg>
    </div>
    <!-- Toast 提示 -->
    <div v-if="toastMessage" class="toast">{{ toastMessage }}</div>
    <div
      v-if="showEmptyOverlay"
      class="empty-overlay"
    >
      <img
        class="empty-bg"
        :src="require('@/assets/img/post-card/empty_bg.png')"
        alt=""
      >
      <div class="input-block">
        <input class="input" type="text" v-model="machineIdInput" :placeholder="i18n.inputPlaceholder" />
        <div class="button" @click="handleInputMachineId">{{ i18n.confirm }}</div>
      </div>
    </div>
    <template v-else>
      <div
        class="page-ai-upload"
        :draggable="false"
      >
        <input type="file" ref="fileRef" @change="fileChange" hidden>
        <div class="upload-pic-result-container" id="upload-pic-result" :style="resultContainerStyle">
          <img :src="uploadSrc" alt="">
          <!-- 相框图层 - 使用 base64 格式避免跨域问题 -->
          <img v-if="selectedDecoBase64" class="deco-layer" :src="selectedDecoBase64" alt="">
          <!-- 二维码图层 - 右下角 -->
          <img v-if="qrCodeBase64" class="qrcode-layer" :src="qrCodeBase64" alt="">
        </div>
        <div class="page-ai-upload-container">
          <button
            v-if="!uploadSrc"
            type="button"
            class="upload-btn"
            @click="uploadFile"
          >
            <img
              class="add-icon"
              :src="language === 'english'
                ? require('@/assets/img/ai-voice-photo/upload/add_photo_en.gif')
                : require('@/assets/img/ai-voice-photo/upload/add_photo_cn.gif')"
              alt=""
            >
          </button>
          <div
            v-else
            class="upload-pic"
            id="upload-pic-original-image"
          >
            <img :src="uploadSrc" alt="" :style="imgStyle">
          </div>
          <!-- 相框图层 - 独立显示，不依赖上传状态 -->
          <img v-if="selectedDecoBase64" class="deco-layer" :src="selectedDecoBase64" alt="">
          <!-- 录音功能区域 - 右下角 -->
          <div class="recorder-area">
            <!-- 状态一：初始状态 - 录音按钮 -->
            <div v-if="recorderStatus === 'idle'" class="recorder-idle" @click="startRecording">
              <img :src="require('@/assets/img/record/lvyin.png')" alt="开始录音">
            </div>
            <!-- 状态二：录音中 - 重新开始 + 停止 + 倒计时 -->
            <div v-else-if="recorderStatus === 'recording'" class="recorder-recording">
              <img class="re-record" :src="require('@/assets/img/record/lvyinrestart.png')" alt="重新录音" @click="restartRecording">
              <div class="countdown">{{ recorderTime }}s</div>
              <img class="stop" :src="require('@/assets/img/record/lvyinok.png')" alt="停止录音" @click="stopRecording">
            </div>
            <!-- 状态三：录音完成 - 重新开始 + 播放 -->
            <div v-else-if="recorderStatus === 'done'" class="recorder-done">
              <img class="re-record" :src="require('@/assets/img/record/lvyinrestart.png')" alt="重新录音" @click="restartRecording">
              <img v-if="!isPlaying" class="play" :src="require('@/assets/img/record/lvyinplay.png')" alt="播放" @click="togglePlayAudio">
              <img v-else class="play" :src="require('@/assets/img/record/lvyinplaystop.png')" alt="停止" @click="togglePlayAudio">
            </div>
          </div>
        </div>
        <!-- 提示语轮播区域 -->
        <div class="page-ai-upload-tips">
          <transition name="fade" mode="out-in">
            <div :key="currentTipIndex" class="tip-text">{{ tipList[currentTipIndex] }}</div>
          </transition>
        </div>
        <!-- 相框选择区域 -->
        <div class="page-ai-upload-deco" v-if="photoDecoList.length > 0">
          <div class="deco-list">
            <div
              v-for="(item, index) in photoDecoList"
              :key="index"
              class="deco-item"
              :class="{ active: selectedDeco === item }"
              @click="handleSelectDeco(item)"
            >
              <img :src="item" alt="">
            </div>
          </div>
        </div>
        <div class="page-ai-upload-footer">
          <!-- 重新制作按钮 -->
          <button
            type="button"
            class="page-ai-upload-reset-btn"
            @click="handleReset"
          >
            {{ i18n.reset }}
          </button>
          <!-- 提交按钮 -->
          <button
            type="button"
            class="page-ai-upload-submit-btn"
            :class="{ disabled: !uploadSrc || isSubmitting }"
            @click="handleSubmitFile"
          >
            <span v-if="isSubmitting" class="loading-spinner" />
            <span v-else>{{ i18n.submit }}</span>
          </button>
        </div>
        <!-- Loading 遮罩层 -->
        <div class="loading-overlay" v-if="isSubmitting">
          <div class="loading-content">
            <div class="loading-spinner-large" />
            <div class="loading-text">{{ i18n.processing }}</div>
          </div>
        </div>
        <!-- 确认弹窗 -->
        <div class="confirm-overlay" v-if="showConfirm">
          <div class="confirm-dialog">
            <div class="confirm-title">{{ i18n.dialogTitle }}</div>
            <div class="confirm-message">{{ i18n.resetConfirmMsg }}</div>
            <div class="confirm-buttons">
              <button type="button" class="confirm-btn cancel" @click="handleCancelReset">{{ i18n.cancel }}</button>
              <button type="button" class="confirm-btn confirm" @click="handleConfirmReset">{{ i18n.confirm }}</button>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import interact from 'interactjs';
import Compressor from 'compressorjs';
import QRCode from 'qrcode';
import { htmlToCanvas } from '@/utils/canvas';
import { uploadPrintPhoto, getPhotoDecoList, uploadVoice } from '@/services/home';
// 引入 recorder-core
import Recorder from 'recorder-core';
import 'recorder-core/src/engine/mp3';
import 'recorder-core/src/engine/mp3-engine';

export default {
  name: 'McIndex',
  data() {
    return {
      machineId: null, // 机器编号（从 data 中定义，便于修改）
      machineIdInput: '',
      showEmptyOverlay: true,
      toastMessage: '', // Toast 提示消息

      uploadSrc: '',
      sourceFileName: '', // 源文件名（不含后缀）
      sourceFileExt: '', // 源文件后缀
      interactInstance: null, // 保存 interact 实例，用于销毁

      width: 0,
      height: 0, // 统一为数字类型
      initialDistance: 0,
      baseScale: 1,
      currentScale: 1,
      scale: 1,
      rotate: 0,
      scaleX: 1,
      scaleY: 1,
      deco: '',
      photoDecoList: [], // 相框列表
      selectedDeco: '', // 当前选中的相框 URL
      selectedDecoBase64: '', // 相框的 base64 格式（用于合成）
      // 录音相关
      recorderStatus: 'idle', // 录音状态：idle-初始, recording-录音中, done-录音完成
      recorderTime: 60, // 录音倒计时（秒）
      recorderTimer: null, // 倒计时定时器
      recorderInstance: null, // Recorder 实例
      audioUrl: '', // 录音完成的音频 URL
      audioPlayer: null, // 音频播放器实例
      isPlaying: false, // 是否正在播放
      audioBlob: null, // 录音的 Blob 对象
      // 提交相关
      isSubmitting: false, // 是否正在提交
      showConfirm: false, // 是否显示确认弹窗
      finalImageUrl: '', // 最终合成的图片 URL
      qrCodeBase64: '', // 二维码图片的 base64
      voiceId: '', // 声音id
      initialX: 0,
      initialY: 0,
      startX: 0,
      startY: 0,
      deltaX: 0,
      deltaY: 0,
      // 手势缩放相关
      isGesturing: false, // 是否正在进行双指手势
      gestureStartScale: undefined, // 手势开始时的 scale 值
      gestureStartRotate: undefined, // 手势开始时的 rotate 值
      initialTouchDistance: undefined, // 初始触摸点距离
      initialTouchAngle: undefined, // 初始触摸点角度
      lastTouchAngle: undefined, // 上一帧触摸点角度（逐帧累加旋转，避免 atan2 跳变）
      // 提示语轮播
      currentTipIndex: 0, // 当前显示的提示语索引
      tipTimer: null, // 轮播定时器
    };
  },
  computed: {
    ...mapGetters([
      'openId',
      'appConfig',
      'languageInfo',
      'language',
    ]),
    // 国际化文本
    i18n() {
      const homePage = this.languageInfo?.homePage || {};
      const getText = (key) => homePage[key]?.[this.language] || homePage[key]?.china || key;
      return {
        inputPlaceholder: getText('inputPlaceholder'),
        confirm: getText('confirm'),
        invalidMachineId: getText('invalidMachineId'),
        tipList: homePage.tipList?.[this.language] || homePage.tipList?.china || [],
        reset: getText('reset'),
        submit: getText('submit'),
        cancel: getText('cancel'),
        dialogTitle: getText('dialogTitle'),
        resetConfirmMsg: getText('resetConfirmMsg'),
        processing: getText('processing'),
        stopRecordingFirst: getText('stopRecordingFirst'),
        imageReadFailed: getText('imageReadFailed'),
        voiceUploadFailed: getText('voiceUploadFailed'),
        imageGenerateFailed: getText('imageGenerateFailed'),
        uploadFailed: getText('uploadFailed'),
        decoListFailed: getText('decoListFailed'),
        decoLoadFailed: getText('decoLoadFailed'),
        micPermissionRequired: getText('micPermissionRequired'),
        httpsRequired: getText('httpsRequired'),
        recordingFailed: getText('recordingFailed'),
        uploadSuccess: getText('uploadSuccess'),
        compressFailed: getText('compressFailed'),
      };
    },
    // 提示语列表 - 使用计算属性实现多语言
    tipList() {
      return this.i18n.tipList;
    },
    online() {
      // 统一返回数字类型
      const online = this.$route.query.online || this.getQuery('online') || 1;
      return Number(online);
    },
    // 提取图片样式为计算属性，便于维护
    imgStyle() {
      return {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(calc(-50% + ${this.deltaX}px), calc(-50% + ${this.deltaY}px)) scale(${this.scale}) rotate(${this.rotate}deg) scaleX(${this.scaleX}) scaleY(${this.scaleY}) translateZ(0px)`,
        transition: 'none',
      };
    },
    // 结果展示容器样式 - 使用行内样式绕过 postcss-pxtorem 转换，确保固定尺寸
    resultContainerStyle() {
      return {
        width: '594px',
        height: '885.5px',
      };
    },
  },
  methods: {
    // 切换语言（中文 <-> 英文）
    toggleLanguage() {
      const newLang = this.language === 'china' ? 'english' : 'china';
      this.$store.dispatch('toggleLanguage', newLang);
    },
    // 启动提示语轮播
    startTipCarousel() {
      if (!this.tipList || this.tipList.length === 0) return;
      this.tipTimer = setInterval(() => {
        this.currentTipIndex = (this.currentTipIndex + 1) % this.tipList.length;
      }, 2000); // 每2秒切换
    },
    // 停止提示语轮播
    stopTipCarousel() {
      if (this.tipTimer) {
        clearInterval(this.tipTimer);
        this.tipTimer = null;
      }
    },
    getQuery(param) {
      const reg = new RegExp(`(^|&)${param}=([^&]*)(&|$)`);
      const r = window.location.search.substr(1).match(reg)
        || window.location.hash
          .substring(window.location.hash.search(/\?/) + 1)
          .match(reg);
      if (r != null) {
        return decodeURIComponent(r[2]);
      }
      return '';
    },
    initPageData() {
      // 使用 != null 判断，避免 0 值被误判为空
      if (this.machineId == null) {
        this.machineId = this.$route.query.eq_id || this.getQuery('eq_id') || null;
      }
      this.showEmptyOverlay = this.machineId == null;
    },
    handleInputMachineId() {
      // 添加输入验证
      const input = this.machineIdInput?.trim();
      if (!input) {
        this.showToast(this.i18n.invalidMachineId);
        return;
      }
      const machineId = Number(input);
      if (Number.isNaN(machineId) || machineId <= 0) {
        this.showToast(this.i18n.invalidMachineId);
        return;
      }
      this.machineId = machineId;
      this.initPageData();
    },
    // Toast 提示方法
    showToast(message, duration = 2000) {
      this.toastMessage = message;
      setTimeout(() => {
        this.toastMessage = '';
      }, duration);
    },
    uploadFile() {
      this.$refs.fileRef.dispatchEvent(new MouseEvent('click'));
    },
    readImg(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = (err) => reject(new Error('图片加载失败', err));
          img.src = e.target.result;
        };
        reader.onerror = (err) => reject(new Error('文件读取失败', err));
        reader.readAsDataURL(file);
      });
    },
    async fileChange(res) {
      try {
        const { files } = res.target;
        if (!files || !files[0]) return;

        // 保存源文件名和后缀
        const fullName = files[0].name;
        const lastDotIndex = fullName.lastIndexOf('.');
        this.sourceFileName = lastDotIndex > 0 ? fullName.substring(0, lastDotIndex) : fullName;
        this.sourceFileExt = lastDotIndex > 0 ? fullName.substring(lastDotIndex) : '.png';

        const img = await this.readImg(files[0]);
        this.width = img.width;
        this.height = img.height;
        this.uploadSrc = img.src;
        this.initialDistance = 0;
        this.baseScale = 1;
        this.currentScale = 1;
        // 基于容器宽度 594px 计算，确保图片适配容器
        this.scale = 594 / Math.max(img.width, img.height);
        this.rotate = 0;
        this.scaleX = 1;
        this.scaleY = 1;
        this.initialX = 0;
        this.initialY = 0;
        this.startX = 0;
        this.startY = 0;
        this.deltaX = 0;
        this.deltaY = 0;
        this.$nextTick(() => {
          this.initInteract();
        });
      } catch (error) {
        console.error('图片读取失败:', error);
        this.showToast(this.i18n.imageReadFailed);
      }
    },
    initInteract() {
      const imgElement = document.getElementById('upload-pic-original-image');
      if (!imgElement) return;

      // 销毁之前的 interact 实例，避免内存泄漏
      if (this.interactInstance) {
        this.interactInstance.unset();
      }

      // 使用原生触摸事件处理双指缩放和旋转（iOS 兼容性更好）
      imgElement.addEventListener('touchstart', this.handleTouchStart, { passive: false });
      imgElement.addEventListener('touchmove', this.handleTouchMove, { passive: false });
      imgElement.addEventListener('touchend', this.handleTouchEnd, { passive: false });
      // Android 特有事件：触摸被系统取消时（如来电、弹窗），确保状态重置
      imgElement.addEventListener('touchcancel', this.handleTouchCancel, { passive: false });

      this.interactInstance = interact(imgElement)
        .draggable({
          // 配置选项
          modifiers: [
            interact.modifiers.restrictRect({
              // restriction: 'parent', // 限制在父容器内移动
              // endOnly: true, // 仅在拖动结束时检查边界
            }),
          ],
          // Android 兼容性：允许所有指针类型
          allowFrom: null,
          // 事件监听
          listeners: {
            start: () => {
              imgElement.style.cursor = 'grabbing';
            },
            move: (event) => {
              // 如果是双指手势，不处理拖动
              if (this.isGesturing) return;

              // 防御性检查：确保 dx/dy 是有效数值
              const dx = Number.isFinite(event.dx) ? event.dx : 0;
              const dy = Number.isFinite(event.dy) ? event.dy : 0;

              // 单指拖动或触摸拖动时才移动
              // Android 兼容：检查 pointerType 和 buttons
              const isTouch = event.pointerType === 'touch';
              const isMouse = event.buttons === 1 || event.buttons === 0;

              if (isTouch || isMouse) {
                this.deltaX += dx;
                this.deltaY += dy;
              }
            },
            end: () => {
              imgElement.style.cursor = 'grab';
              // Android 兼容：确保状态清理
              this.isGesturing = false;
            },
          },
        });
    },
    // 计算两点之间的距离（带防御性检查）
    getDistance(p1, p2) {
      // 防御性检查：确保触摸点有效
      if (!p1 || !p2 || typeof p1.clientX !== 'number' || typeof p2.clientX !== 'number') {
        return 0;
      }
      const dx = p2.clientX - p1.clientX;
      const dy = p2.clientY - p1.clientY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      // 确保返回有效数值
      return Number.isFinite(distance) ? distance : 0;
    },
    // 计算两点之间的角度（带防御性检查）
    getAngle(p1, p2) {
      // 防御性检查：确保触摸点有效
      if (!p1 || !p2 || typeof p1.clientX !== 'number' || typeof p2.clientX !== 'number') {
        return 0;
      }
      const dx = p2.clientX - p1.clientX;
      const dy = p2.clientY - p1.clientY;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      // 确保返回有效数值
      return Number.isFinite(angle) ? angle : 0;
    },
    // 重置手势状态（抽取为独立方法，确保彻底重置）
    resetGestureState() {
      this.isGesturing = false;
      this.gestureStartScale = undefined;
      this.gestureStartRotate = undefined;
      this.initialTouchDistance = undefined;
      this.initialTouchAngle = undefined;
      this.lastTouchAngle = undefined;
    },
    // 触摸开始
    handleTouchStart(event) {
      // 防御性检查：确保事件和触摸点存在
      if (!event || !event.touches) return;

      // 阻止默认行为，防止浏览器将滑动识别为前进/后退手势（如360浏览器）
      if (event.cancelable) {
        event.preventDefault();
      }

      if (event.touches.length === 2) {
        this.isGesturing = true;
        // 记录初始状态（确保当前值有效）
        this.gestureStartScale = Number.isFinite(this.scale) ? this.scale : 1;
        this.gestureStartRotate = Number.isFinite(this.rotate) ? this.rotate : 0;
        // 记录初始触摸点信息
        this.initialTouchDistance = this.getDistance(event.touches[0], event.touches[1]);
        this.initialTouchAngle = this.getAngle(event.touches[0], event.touches[1]);
        this.lastTouchAngle = this.initialTouchAngle;
        // 如果初始距离为 0，重置状态避免除零错误
        if (this.initialTouchDistance === 0) {
          this.resetGestureState();
        }
      }
    },
    // 触摸移动
    handleTouchMove(event) {
      // 防御性检查
      if (!event || !event.touches) return;

      if (event.touches.length === 2 && this.isGesturing) {
        // 某些 Android 设备需要显式阻止默认行为
        if (event.cancelable) {
          event.preventDefault();
        }

        // 确保初始值有效
        if (!Number.isFinite(this.initialTouchDistance) || this.initialTouchDistance === 0) {
          this.resetGestureState();
          return;
        }

        // 计算当前距离和角度
        const currentDistance = this.getDistance(event.touches[0], event.touches[1]);
        const currentAngle = this.getAngle(event.touches[0], event.touches[1]);

        // 防御性检查：确保计算结果有效
        if (!Number.isFinite(currentDistance) || currentDistance === 0) {
          return;
        }

        // 计算缩放比例
        const scaleRatio = currentDistance / this.initialTouchDistance;
        // 确保比例值有效
        if (!Number.isFinite(scaleRatio)) {
          return;
        }

        let newScale = (this.gestureStartScale || 1) * scaleRatio;
        // 限制缩放范围，并确保是有效数值
        newScale = Math.max(0.1, Math.min(1.5, newScale));
        this.scale = Number.isFinite(newScale) ? newScale : 1;

        // 计算旋转角度（逐帧累加，避免 atan2 在 ±180° 跳变导致360°旋转不连续）
        let angleDiff = currentAngle - (this.lastTouchAngle || 0);
        // 将角度差规范化到 [-180, 180]，消除跳变
        while (angleDiff > 180) angleDiff -= 360;
        while (angleDiff < -180) angleDiff += 360;
        this.rotate += angleDiff;
        this.lastTouchAngle = currentAngle;
      }
    },
    // 触摸结束
    handleTouchEnd(event) {
      // 防御性检查：某些 Android 设备可能没有 touches 属性
      const touchCount = event?.touches?.length ?? 0;

      if (touchCount < 2) {
        this.resetGestureState();
      }
    },
    // 触摸取消（Android 特有事件，确保状态重置）
    handleTouchCancel() {
      this.resetGestureState();
    },
    // 销毁 interact 实例
    destroyInteract() {
      const imgElement = document.getElementById('upload-pic-original-image');
      if (imgElement) {
        // 移除触摸事件监听器
        imgElement.removeEventListener('touchstart', this.handleTouchStart);
        imgElement.removeEventListener('touchmove', this.handleTouchMove);
        imgElement.removeEventListener('touchend', this.handleTouchEnd);
        imgElement.removeEventListener('touchcancel', this.handleTouchCancel);
      }
      if (this.interactInstance) {
        this.interactInstance.unset();
        this.interactInstance = null;
      }
    },
    // 同步结果容器中图片的样式（按比例调整）
    syncResultImageStyle() {
      const uploadContainer = document.querySelector('.page-ai-upload-container');
      const resultContainer = document.getElementById('upload-pic-result');
      const resultImg = resultContainer?.querySelector('img');

      if (!uploadContainer || !resultContainer || !resultImg) return;

      // 计算比例：结果容器尺寸 / 上传容器实际尺寸
      const scaleRatio = 594 / uploadContainer.offsetWidth;

      console.log('上传容器尺寸:', uploadContainer.offsetWidth, '×', uploadContainer.offsetHeight);
      console.log('比例:', scaleRatio);

      // 设置结果容器中图片的样式
      // 注意：scale 也需要乘以比例，保持图片在容器中的相对大小一致
      resultImg.style.position = 'absolute';
      resultImg.style.top = '50%';
      resultImg.style.left = '50%';
      resultImg.style.transform = `translate(calc(-50% + ${this.deltaX * scaleRatio}px), calc(-50% + ${this.deltaY * scaleRatio}px)) scale(${this.scale * scaleRatio}) rotate(${this.rotate}deg) scaleX(${this.scaleX}) scaleY(${this.scaleY}) translateZ(0px)`;
    },
    async generateImage(canvasId, options) {
      const $canvas = document.getElementById(canvasId);
      const canvas = await htmlToCanvas($canvas, options);
      return canvas.toDataURL('image/png');
    },
    async handleSubmitFile() {
      if (!this.uploadSrc || this.isSubmitting) return;

      // 检查是否正在录音
      if (this.recorderStatus === 'recording') {
        this.showToast(this.i18n.stopRecordingFirst);
        return;
      }

      this.isSubmitting = true;
      let qrCodeBase64 = '';

      try {
        // 1. 如果有录音，上传录音获取 urldata
        if (this.audioBlob) {
          try {
            const voiceRes = await uploadVoice({
              eqId: this.machineId,
              file: this.audioBlob,
              name: `recording_${Date.now()}.mp3`,
            });
            console.log('录音上传成功:', voiceRes);
            const urldata = voiceRes?.data?.urldata;
            console.log('urldata', urldata);
            if (urldata) {
              // 2. 将 urldata 转为二维码图片
              qrCodeBase64 = await QRCode.toDataURL(urldata, {
                width: 200,
                margin: 1,
              });
              // 设置二维码图片用于合成
              this.qrCodeBase64 = qrCodeBase64;
              this.voiceId = voiceRes?.data?.id;
            }
          } catch (error) {
            console.error('录音上传失败:', error);
            this.showToast(this.i18n.voiceUploadFailed);
            this.isSubmitting = false;
            return;
          }
        }

        // 3. 同步结果容器中图片的样式（按比例调整定位）
        this.syncResultImageStyle();

        // 4. 合成图片（用户图片 + 相框 + 二维码）
        const data = await this.generateImage('upload-pic-result', {
          backgroundColor: 'transparent',
        });

        const blob = await fetch(data).then((res) => res.blob());
        const file = new File([blob], `upload-file-${Date.now()}.png`, { type: 'image/png' });

        // 4. 压缩图片并上传
        new Compressor(file, {
          quality: 0.6,
          maxWidth: 1188,
          maxHeight: 1771,
          convertSize: 200 * 1024,
          success: async (result) => {
            const compressedFile = new File([result], `${this.sourceFileName}_${Date.now()}${this.sourceFileExt}`, {
              type: result.type,
            });
            await this.handleUploadFileToServer(compressedFile);
          },
          error: (err) => {
            console.error('压缩失败:', err);
            this.showToast(this.i18n.compressFailed);
            this.isSubmitting = false;
          },
        });
      } catch (error) {
        console.error('图片生成失败:', error);
        this.showToast(this.i18n.imageGenerateFailed);
        this.isSubmitting = false;
      }
    },
    async handleUploadFileToServer(file) {
      try {
        console.log('上传成功: file', file);
        const params = {
          eqId: this.machineId,
          file,
          name: file.name, // 从 File 对象获取文件名
          ...(this.voiceId ? { voiceid: this.voiceId } : { voiceid: '' }),
        };
        console.log('uploadPrintPhoto 参数:', JSON.parse(JSON.stringify(params)));
        const res = await uploadPrintPhoto(params);
        console.log('上传成功:', res);
        // 获取最终图片 URL 并展示
        const pathB = res?.data?.pathB;
        console.log('pathB', pathB);
        if (pathB) {
          // 跳转到打印页面，带上图片 URL
          this.$router.push({
            path: '/print',
            query: {
              imageUrl: pathB,
              machineId: this.machineId,
            },
          });
        }
      } catch (error) {
        console.error('上传失败:', error);
        this.showToast(this.i18n.uploadFailed);
      } finally {
        this.isSubmitting = false;
      }
    },
    // 获取相框列表
    async getPhotoDecoList() {
      if (!this.machineId) return;
      try {
        const res = await getPhotoDecoList({ eqId: this.machineId });
        console.log('getPhotoDecoList', res);
        this.photoDecoList = res.data.data || [];
        console.log('photoDecoList', this.photoDecoList);
        // 默认选中第一个相框
        if (this.photoDecoList.length > 0) {
          this.handleSelectDeco(this.photoDecoList[0]);
        }
      } catch (error) {
        console.error('获取相框列表失败:', error);
        this.showToast(this.i18n.decoListFailed);
      }
    },
    // 选择相框
    handleSelectDeco(decoUrl) {
      // 如果点击已选中的相框，则取消选中
      if (this.selectedDeco === decoUrl) {
        this.selectedDeco = '';
        this.selectedDecoBase64 = '';
      } else {
        this.selectedDeco = decoUrl;
        // 加载相框图片并转换为 base64
        this.loadDecoAsBase64(decoUrl);
      }
    },
    // 将相框图片转换为 base64（使用 canvas 方式，跨域失败则直接使用 URL）
    async loadDecoAsBase64(url) {
      // 验证 URL 是否有效
      if (!url || typeof url !== 'string' || !url.startsWith('http')) {
        console.warn('相框 URL 无效:', url);
        return '';
      }

      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous'; // 处理跨域
        img.onload = () => {
          try {
            // 创建 canvas 并绘制图片
            const canvas = document.createElement('canvas');
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            // 转换为 base64
            const base64 = canvas.toDataURL('image/png');
            this.selectedDecoBase64 = base64;
            resolve(base64);
          } catch (error) {
            // Canvas 跨域被污染时，直接使用原始 URL
            console.warn('Canvas 跨域受限，使用原始 URL:', url);
            this.selectedDecoBase64 = url;
            resolve(url);
          }
        };
        img.onerror = () => {
          // 图片加载失败时，直接使用原始 URL
          console.warn('图片加载失败，使用原始 URL:', url);
          this.selectedDecoBase64 = url;
          resolve(url);
        };
        img.src = url;
      });
    },
    // ========== 录音相关方法（使用 recorder-core） ==========
    // 初始化录音实例并请求权限
    initRecorder() {
      const This = this;

      // 创建 Recorder 实例
      this.recorderInstance = Recorder({
        type: 'mp3', // 录音格式
        sampleRate: 16000, // 采样率
        bitRate: 16, // 比特率
        // iOS Safari 需要的音频轨道配置
        audioTrackSet: {
          echoCancellation: true, // 回声消除
          noiseSuppression: true, // 噪音抑制
          autoGainControl: true, // 自动增益
        },
        onProcess(buffers, powerLevel, duration) {
          // 录音过程中的回调
          This.recorderDuration = duration;
        },
      });

      // 打开麦克风授权
      return new Promise((resolve, reject) => {
        this.recorderInstance.open(() => {
          // 授权成功
          resolve(true);
        }, (msg, isUserNotAllow) => {
          // 授权失败
          console.error('录音授权失败:', msg, isUserNotAllow);
          const isHTTPS = window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
          if (isUserNotAllow) {
            This.showToast(This.i18n.micPermissionRequired);
          } else if (!isHTTPS) {
            This.showToast(This.i18n.httpsRequired);
          } else {
            This.showToast(`${This.i18n.recordingFailed}: ${msg}`);
          }
          This.recorderInstance = null;
          reject(new Error(msg));
        });
      });
    },
    // 开始录音
    async startRecording() {
      // 如果没有实例或实例已关闭，先初始化
      if (!this.recorderInstance) {
        try {
          await this.initRecorder();
        } catch (error) {
          return;
        }
      }

      // 开始录音
      this.recorderInstance.start();
      this.recorderStatus = 'recording';
      this.recorderTime = 60;
      this.startCountdown();
    },
    // 开始倒计时
    startCountdown() {
      this.recorderTimer = setInterval(() => {
        this.recorderTime -= 1;
        if (this.recorderTime <= 0) {
          this.stopRecording();
        }
      }, 1000);
    },
    // 停止录音
    stopRecording() {
      if (!this.recorderInstance) return;

      // 清除倒计时
      if (this.recorderTimer) {
        clearInterval(this.recorderTimer);
        this.recorderTimer = null;
      }

      // 停止录音
      this.recorderInstance.stop(
        (blob, duration) => {
          // 录音成功
          console.log('录音成功:', blob, '时长:', duration);
          // 保存 blob 和生成音频 URL
          this.audioBlob = blob;
          this.audioUrl = URL.createObjectURL(blob);
          this.recorderStatus = 'done';
          // 关闭录音实例
          this.recorderInstance.close();
          this.recorderInstance = null;
        },
        (msg) => {
          // 录音失败
          console.error('录音失败:', msg);
          this.showToast(this.i18n.recordingFailed);
          this.recorderInstance.close();
          this.recorderInstance = null;
        },
      );
    },
    // 重新开始录音
    restartRecording() {
      // 停止播放
      if (this.audioPlayer) {
        this.audioPlayer.pause();
        this.audioPlayer = null;
        this.isPlaying = false;
      }
      // 清除之前的录音
      if (this.audioUrl) {
        URL.revokeObjectURL(this.audioUrl);
        this.audioUrl = '';
      }
      // 清除旧的倒计时定时器
      if (this.recorderTimer) {
        clearInterval(this.recorderTimer);
        this.recorderTimer = null;
      }
      // 重置状态
      this.recorderStatus = 'idle';
      this.recorderTime = 60;
      // 重新开始
      this.startRecording();
    },
    // 播放/暂停录音
    togglePlayAudio() {
      if (!this.audioUrl) return;
      if (this.isPlaying) {
        // 暂停播放
        if (this.audioPlayer) {
          this.audioPlayer.pause();
          this.isPlaying = false;
        }
      } else {
        // 开始播放
        if (!this.audioPlayer) {
          this.audioPlayer = new Audio(this.audioUrl);
          this.audioPlayer.onended = () => {
            this.isPlaying = false;
          };
        }
        this.audioPlayer.play();
        this.isPlaying = true;
      }
    },
    // 重新制作
    handleReset() {
      // 有录音或有上传图片时，显示确认弹窗
      if (this.uploadSrc || this.audioBlob) {
        this.showConfirm = true;
      } else {
        // 没有录音且没有上传图片时，只取消相框的选中状态
        this.selectedDeco = '';
        this.selectedDecoBase64 = '';
      }
    },
    // 取消重新制作
    handleCancelReset() {
      this.showConfirm = false;
    },
    // 确认重新制作 - 执行重置
    handleConfirmReset() {
      this.showConfirm = false;

      // 1. 重置图片相关
      this.uploadSrc = '';
      this.sourceFileName = '';
      this.sourceFileExt = '';
      this.width = 0;
      this.height = 0;
      this.scale = 1;
      this.rotate = 0;
      this.deltaX = 0;
      this.deltaY = 0;

      // 2. 重置相框相关
      this.selectedDeco = '';
      this.selectedDecoBase64 = '';
      this.qrCodeBase64 = '';

      // 3. 重置录音相关
      if (this.audioPlayer) {
        this.audioPlayer.pause();
        this.audioPlayer = null;
      }
      if (this.audioUrl) {
        URL.revokeObjectURL(this.audioUrl);
      }
      this.audioUrl = '';
      this.audioBlob = null;
      this.recorderStatus = 'idle';
      this.recorderTime = 60;
      this.isPlaying = false;

      // 4. 重置提交相关
      this.isSubmitting = false;
      this.finalImageUrl = '';

      // 5. 销毁 interact 实例
      this.destroyInteract();
    },
  },
  created() {
    this.initPageData();
    // 启动提示语轮播
    this.startTipCarousel();
  },
  watch: {
    // 监听 machineId 变化，获取相框列表
    machineId: {
      handler(newVal) {
        if (newVal) {
          this.getPhotoDecoList();
        }
      },
      immediate: true, // 页面加载时如果已有 machineId 立即触发
    },
  },
  beforeDestroy() {
    // 组件销毁时清理 interact 实例，避免内存泄漏
    this.destroyInteract();
    // 清理提示语轮播定时器
    this.stopTipCarousel();
    // 清理音频播放器
    if (this.audioPlayer) {
      this.audioPlayer.pause();
      this.audioPlayer = null;
    }
    // 清理录音实例
    if (this.recorderInstance) {
      this.recorderInstance.close();
      this.recorderInstance = null;
    }
    // 清理录音定时器和音频资源
    if (this.recorderTimer) {
      clearInterval(this.recorderTimer);
      this.recorderTimer = null;
    }
    if (this.audioUrl) {
      URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = '';
    }
    this.audioBlob = null;
  },
};
</script>

<style lang="less" scoped>
.mc-index {
  box-sizing: border-box;
  min-height: 100vh;
  height: 100%;
  padding-bottom: 300px;
  background: #fff;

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
    img {
      width: 36px;
      height: 36px;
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

  .empty-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
    .empty-bg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .input-block {
      position: absolute;
      top: 300px;
      left: 0;
      right: 0;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      .input {
        box-sizing: border-box;
        width: 400px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        line-height: 1;
        text-align: center;
        border-radius: 40px;
        background: #fff;
        border: 1px solid #0066cc;
      }
      .button {
        width: 400px;
        height: 80px;
        margin-top: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 28px;
        line-height: 1;
        border-radius: 40px;
        background: #0066cc;
      }
    }
  }
}

.page-ai-upload {
  box-sizing: border-box;
  position: relative;
  z-index: 1; // iOS Safari 兼容：创建新的层叠上下文
  width: 100%;
  min-height: 100vh;
  padding: 80px 0 0 0; // 减少顶部 padding，让内容从顶部开始
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  user-select: none;
  touch-action: none;
  overflow-y: auto;

  .upload-rule-overlay {
    box-sizing: border-box;
    position: relative;
    width: 730px;
    margin: 400px auto;
    padding: 50px 0 30px 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #fff;
    border-radius: 6px;
    img {
      width: 690px;
      display: block;
      margin: 0 auto;
    }
    .action {
      width: 338px;
      height: 80px;
      margin: 30px auto 0;
      background: url("~@/assets/img/ai-voice-photo/style/style_submit_btn.png") no-repeat left top;
      background-size: contain;
    }
  }
  .upload-pic-result-container {
    box-sizing: border-box;
    position: absolute;
    left: -9999px; // 移到屏幕外，iOS Safari 兼容
    width: 594px;
    height: 885.5px;
    overflow: hidden;
    background-color: transparent;
    // 相框图层
    .deco-layer {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 10;
    }
    // 二维码图层 - 显示在最上层（右下角）
    .qrcode-layer {
      position: absolute;
      right: 158px;
      bottom: 360px;
      width: 200px;
      height: 200px;
      z-index: 20; // 比相框图层更高
      pointer-events: none;
    }
  }

  &-container {
    position: relative;
    z-index: 1; // 确保在 upload-pic-result-container 上面
    width: 594px;
    height: 885.5px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto; // 水平居中
    border: 1px solid black;
    border-radius: 2px;
    .upload-btn {
      width: 200px;
      height: 200px;
      margin: 0 auto;
      .add-icon {
        width: 100%;
        height: 100%;
        display: block;
      }
    }
    .upload-pic {
      box-sizing: border-box;
      position: absolute;
      width: 594px;
      height: 885.5px;
      overflow: hidden;
      z-index: 2;
      border-radius: 2px;
    }
    // 相框图层 - 独立于上传状态
    .deco-layer {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 10;
    }
    // 录音区域 - 右下角
    .recorder-area {
      position: absolute;
      right: 20px;
      bottom: 20px;
      z-index: 20;
      .recorder-idle {
        cursor: pointer;
        img {
          width: 120px;
          height: 120px;
        }
      }
      .recorder-recording {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 10px 15px;
        background: rgba(0, 0, 0, 0.6);
        border-radius: 40px;
        .re-record,
        .stop {
          width: 90px;
          height: 90px;
          cursor: pointer;
        }
        .countdown {
          min-width: 60px;
          color: #fff;
          font-size: 28px;
          text-align: center;
        }
      }
      .recorder-done {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 10px 15px;
        background: rgba(0, 0, 0, 0.6);
        border-radius: 40px;
        .re-record,
        .play {
          width: 90px;
          height: 90px;
          cursor: pointer;
        }
      }
    }
  }
  &-photo-action {
    width: 520px;
    margin: 20px auto 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .select-photo {
      display: block;
      width: 120px;
      &.disabled {
        opacity: 0.5;
      }
    }
    .zoom-photo {
      display: block;
      width: 106px;
      &.disabled {
        opacity: 0.5;
      }
    }
    .narrow-photo {
      display: block;
      width: 86px;
      &.disabled {
        opacity: 0.5;
      }
    }
    .rotate-photo {
      display: block;
      width: 110px;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
  &-rule-block {
    width: 690px;
    height: 268px;
    margin: 0 auto;
    background: url("~@/assets/img/ai-voice-photo/upload/upload_rule.png") no-repeat left top;
    background-size: contain;
  }
  &-footer {
    position: fixed;
    bottom: 30px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 30px;
    padding: 0 30px;
    .upload-rule {
      width: 650px;
      display: block;
      margin: 20px auto;
    }
  }
  &-reset-btn {
    width: 200px;
    height: 80px;
    background: #f5f5f5;
    border: 2px solid #ddd;
    border-radius: 40px;
    color: #666;
    font-size: 28px;
    cursor: pointer;
    transition: all 0.3s;
    &:active {
      background: #eee;
    }
  }
  &-submit-btn {
    width: 200px;
    height: 80px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    border-radius: 40px;
    color: #fff;
    font-size: 28px;
    cursor: pointer;
    transition: all 0.3s;
    &.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    &:active:not(.disabled) {
      transform: scale(0.98);
    }
  }
  // 提示语轮播区域
  &-tips {
    width: 594px;
    height: 40px;
    margin: 20px auto 0;
    text-align: center;
    overflow: hidden;
    .tip-text {
      color: #666;
      font-size: 24px;
      line-height: 40px;
    }
  }

  // 提示语淡入淡出动画
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }
  .fade-enter,
  .fade-leave-to {
    opacity: 0;
  }
  // 相框选择区域
  &-deco {
    width: 600px;
    margin: 30px auto 0;
    .deco-list {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      padding: 10px 0;
      -webkit-overflow-scrolling: touch;
      &::-webkit-scrollbar {
        display: none;
      }
      .deco-item {
        flex-shrink: 0;
        width: 80px;
        height: 120px;
        border-radius: 8px;
        overflow: hidden;
        border: 2px solid #e0e0e0; // 默认灰色边框
        cursor: pointer;
        transition: border-color 0.2s;
        background: #f5f5f5;
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        &.active {
          border-color: #0066cc; // 选中高亮蓝色边框
          box-shadow: 0 0 8px rgba(0, 102, 204, 0.4); // 添加阴影增强效果
        }
      }
    }
  }
}
.page-ai-upload-progress {
  box-sizing: border-box;
  height: 100vh;
  padding: 20px;
  padding-bottom: calc(constant(safe-area-inset-bottom) + 20px);
  padding-bottom: calc(env(safe-area-inset-bottom) + 20px);
  &-container {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 1px solid black;
  }
  &-desc {
    margin-bottom: 10px;
    color: #333;
    font-size: 28px;
    line-height: 1.2;
  }
  &-bar {
    box-sizing: border-box;
    width: 600px;
    height: 40px;
    border-radius: 20px;
    border: 1px solid black;
    position: relative;
    &-content {
      position: absolute;
      top: 0;
      left: -1px;
      width: var(--width);
      height: 38px;
      border-radius: 20px;
      background: black;
    }
  }
}
.page-ai-upload-composite {
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .composite-photo {
    width: 300px;
    display: block;
    margin: 0 auto;
  }
  .composite-desc {
    color: #333;
    font-size: 28px;
    text-align: center;
    line-height: 1.4;
  }
}
.upload-composite-error-overlay {
  position: relative;
  width: 594px;
  margin: 400px auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #fff;
  border-radius: 6px;
  .title {
    box-sizing: border-box;
    flex: 1;
    padding: 60px 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #000;
    font-size: 30px;
    font-weight: 600;
    line-height: 1.4;
    text-align: center;
    .password {
      margin-top: 50px;
    }
  }
  .action {
    width: 100%;
    height: 130px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-top: 1px solid #eee;
    color: #333;
    font-size: 28px;
    line-height: 1.2;
  }
}

// 最终图片展示区域
.page-ai-upload-result {
  width: 594px;
  margin: 30px auto 0;
  padding: 20px;
  background: #f5f5f5;
  text-align: center;
  .result-image {
    max-width: 100%;
    max-height: 400px;
  }
}

// Loading 遮罩层
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  .loading-content {
    text-align: center;
    .loading-spinner-large {
      width: 60px;
      height: 60px;
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    .loading-text {
      color: #fff;
      font-size: 28px;
    }
  }
}

// Loading 旋转动画
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// 按钮 loading 状态
.loading-spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

// 确认弹窗样式
.confirm-overlay {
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
  .confirm-dialog {
    width: 500px;
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    .confirm-title {
      padding: 30px 0 20px;
      text-align: center;
      font-size: 32px;
      font-weight: 500;
      color: #333;
    }
    .confirm-message {
      padding: 0 40px 30px;
      text-align: center;
      font-size: 28px;
      color: #666;
      line-height: 1.5;
    }
    .confirm-buttons {
      display: flex;
      border-top: 1px solid #eee;
      .confirm-btn {
        flex: 1;
        height: 90px;
        font-size: 30px;
        border: none;
        background: none;
        cursor: pointer;
        &.cancel {
          color: #666;
          border-right: 1px solid #eee;
        }
        &.confirm {
          color: #0066cc;
          font-weight: 500;
        }
        &:active {
          background: #f5f5f5;
        }
      }
    }
  }
}
</style>
