/**
 * 应用全局状态管理
 */
const app = {
  state: {
    // 应用配置
    appConfig: null,
    // 加载状态
    loading: false,
    // 头部标题
    headerTitle: '',
    // 是否显示头部
    showHeader: true,
    language: 'china',
    languageInfo: {
      selectImgCount: {
        china: '选定的照片',
        korean: '선택된 사진',
        english: 'Selected photo',
      },
      selectImgTip: {
        china: '请为每张照片选择相框。',
        korean: '각 사진에 대한 액자를 선택하십시오.',
        english: 'Please select a print frame for each photo.',
      },
      uploadTip: {
        china: '请选择照片。',
        korean: '사진 선택.',
        english: 'Please select a photo.',
      },
      changeImg: {
        china: '更改图片',
        korean: '사진 변경',
        english: 'Change',
      },
      fitImg: {
        china: '适合',
        korean: '맞추기',
        english: 'Fit',
      },
      rotateImg: {
        china: '旋转',
        korean: '회전',
        english: 'Rotate',
      },
      horizontalFlipImg: {
        china: '左右反转',
        korean: '좌우반전',
        english: 'Reverse LR',
      },
      nextBtn: {
        china: '下一个',
        korean: '다음',
        english: 'Next',
      },
      checkImg: {
        china: '请检查您要打印的照片！',
        korean: '출력하실 사진을 미리 확인해 보세요!',
        english: 'Please check the photo you want to print!',
      },
      secondCardTitle: {
        china: '背面将随机打印。',
        korean: '뒷면이 무작위로 인쇄됩니다.',
        english: 'The back will be printed randomly.',
      },
      secondCardDesc: {
        china: '(但背面为1种时随机除外)',
        korean: '(후면이 1종일 경우 랜덤 제외)',
        english: '(However, if there is only one type of back, random is excluded)',
      },
      freeTitle: {
        china: '剩余免费打印数量',
        korean: '남은 무료 인쇄 수량',
        english: 'Free print quantity remaining',
      },
      amountTitle: {
        china: '付款金额',
        korean: '결제 금액',
        english: 'Payment amount',
      },
      passwordPay: {
        china: '密码支付',
        korean: '비밀번호 결제',
        english: 'Password payment',
      },
      passwordNotEnough: {
        china: '可用次数不足，请适当删减需要打印的照片后重试',
        korean: '사용 가능한 횟수가 부족합니다. 인쇄할 사진을 적당히 삭제한 후 다시 시도하십시오',
        english: 'Insufficient times available, please delete the photos you want to print and try again',
      },
      submitSuccessTitle: {
        china: '照片提交成功',
        korean: '사진 제출 성공',
        english: 'Photo submitted successfully',
      },
      submitSuccessDesc: {
        china: '等待终端设备打印',
        korean: '터미널 장치 인쇄 대기 중',
        english: 'Waiting for the terminal device to print',
      },
      passwordRemainingTimes: {
        china: '密码剩余次数：',
        korean: '비밀번호 남은 횟수：',
        english: 'Password remaining times：',
      },
      continuePrint: {
        china: '继续打印',
        korean: '인쇄 재개',
        english: 'Continue Printing',
      },
      closeText: {
        china: '关闭',
        korean: '닫기',
        english: 'closure',
      },
      notOnline: {
        china: '终端设备不在线',
        korean: '터미널 장치가 온라인 상태가 아닙니다',
        english: 'The terminal device is offline',
      },
      notConfig: {
        china: '终端设备未配置',
        korean: '터미널 장치가 구성되지 않았습니다',
        english: 'The terminal device not configured',
      },
      synthesizedDesc: {
        china: '图片合成中，请稍候...',
        korean: '그림 합성 중, 잠시 기다려 주십시오...',
        english: 'The picture is being synthesized. Please wait...',
      },
      uploadingDesc: {
        china: '图片上传中...',
        korean: '사진 업로드 중...',
        english: 'Uploading pictures...',
      },
      createOrderDesc: {
        china: '正在创建订单...',
        korean: '주문 작성 중...',
        english: 'Creating Order...',
      },
      amountDesc: {
        china: '(印刷费用将在自助终端上支付。)',
        korean: '(인쇄 비용은 셀프 서비스 단말기에서 지불할 것이다.)',
        english: '(The printing fee will be paid at the kiosk.)',
      },
      addText: {
        china: '添加',
        korean: '추가',
        english: 'ADD',
      },
      submitText: {
        china: '完成',
        korean: '완료',
        english: 'Complete',
      },
      helpInfo: {
        china: {
          title: '使用说明',
          list: [
            {
              title: '照片选择',
              desc: '上传要打印的照片',
            },
            {
              title: '相框选择',
              desc: '选择心仪的照片相框',
            },
            {
              title: '照片编辑',
              desc: '自由编辑选择的照片',
            },
            {
              title: '照片打印',
              desc: '提交后打印照片',
            },
          ],
          btn: '确认',
        },
        korean: {
          title: '사용 설명',
          list: [
            {
              title: '사진 선택',
              desc: '인쇄할 사진 업로드',
            },
            {
              title: '액자 선택',
              desc: '마음에 드는 사진 액자 선택',
            },
            {
              title: '사진 편집',
              desc: '선택한 사진을 자유롭게 편집',
            },
            {
              title: '사진 인쇄',
              desc: '제출 후 사진 인쇄',
            },
          ],
          btn: '확인',
        },
        english: {
          title: 'Instructions',
          list: [
            {
              title: 'Choosing the photos',
              desc: 'Upload the photo you want to print.',
            },
            {
              title: 'Choosing a picture frame',
              desc: 'Choose a photo frame.',
            },
            {
              title: 'Photo editing',
              desc: 'Photos selected by the editor.',
            },
            {
              title: 'Photo printing',
              desc: 'After submitting, print the photos.',
            },
          ],
          btn: 'Confirm',
        },
      },
      // 首页多语言文本
      homePage: {
        inputPlaceholder: {
          china: '请输入机器编号',
          korean: '기계 번호 입력',
          english: 'Enter machine ID',
        },
        confirm: {
          china: '确定',
          korean: '확인',
          english: 'Confirm',
        },
        invalidMachineId: {
          china: '请输入有效的机器编号',
          korean: '유효한 기계 번호를 입력하십시오',
          english: 'Please enter a valid machine ID',
        },
        tipList: {
          china: ['提示：照片可以放大缩小移动调整位置', '点击麦克风录制声音'],
          korean: ['팁: 사진을 확대/축소하고 이동하여 위치를 조정할 수 있습니다', '마이크를 클릭하여 녹음'],
          english: ['Tip: You can zoom and move the photo to adjust position', 'Click microphone to record'],
        },
        reset: {
          china: '重新制作',
          korean: '다시 만들기',
          english: 'Reset',
        },
        submit: {
          china: '提交',
          korean: '제출',
          english: 'Submit',
        },
        cancel: {
          china: '取消',
          korean: '취소',
          english: 'Cancel',
        },
        dialogTitle: {
          china: '提示',
          korean: '알림',
          english: 'Notice',
        },
        resetConfirmMsg: {
          china: '确定要重新制作吗？当前内容将被清空',
          korean: '다시 만드시겠습니까? 현재 내용이 삭제됩니다',
          english: 'Reset? Current content will be cleared',
        },
        processing: {
          china: '正在处理中...',
          korean: '처리 중...',
          english: 'Processing...',
        },
        stopRecordingFirst: {
          china: '请先停止录音再提交',
          korean: '녹음을 중지한 후 제출하십시오',
          english: 'Please stop recording before submit',
        },
        imageReadFailed: {
          china: '图片读取失败，请重试',
          korean: '이미지 읽기 실패, 다시 시도하십시오',
          english: 'Failed to read image, please retry',
        },
        voiceUploadFailed: {
          china: '录音上传失败',
          korean: '녹음 업로드 실패',
          english: 'Voice upload failed',
        },
        imageGenerateFailed: {
          china: '图片生成失败，请重试',
          korean: '이미지 생성 실패, 다시 시도하십시오',
          english: 'Failed to generate image, please retry',
        },
        uploadFailed: {
          china: '上传失败，请重试',
          korean: '업로드 실패, 다시 시도하십시오',
          english: 'Upload failed, please retry',
        },
        decoListFailed: {
          china: '获取相框列表失败',
          korean: '액자 목록 가져오기 실패',
          english: 'Failed to get frame list',
        },
        decoLoadFailed: {
          china: '相框加载失败',
          korean: '액자 로드 실패',
          english: 'Failed to load frame',
        },
        micPermissionRequired: {
          china: '请允许麦克风权限',
          korean: '마이크 권한을 허용하십시오',
          english: 'Please allow microphone permission',
        },
        httpsRequired: {
          china: '录音需要 HTTPS 环境',
          korean: '녹음에는 HTTPS가 필요합니다',
          english: 'Recording requires HTTPS',
        },
        recordingFailed: {
          china: '录音失败，请重试',
          korean: '녹음 실패, 다시 시도하십시오',
          english: 'Recording failed, please retry',
        },
        uploadSuccess: {
          china: '上传成功！',
          korean: '업로드 성공!',
          english: 'Upload success!',
        },
        compressFailed: {
          china: '图片压缩失败，请重试',
          korean: '이미지 압축 실패, 다시 시도하십시오',
          english: 'Image compression failed, please retry',
        },
        // 语言名称
        languageName: {
          china: '中文',
          korean: '한국어',
          english: 'English',
        },
      },
      // 打印页面多语言文本
      printPage: {
        noImage: {
          china: '暂无图片',
          english: 'No Image',
        },
        back: {
          china: '返回',
          english: 'Back',
        },
        print: {
          china: '打印',
          english: 'Print',
        },
        printing: {
          china: '打印中...',
          english: 'Printing...',
        },
        printFailed: {
          china: '打印失败，请重试',
          english: 'Print failed, please retry',
        },
        longPressToSave: {
          china: '长按图片可保存',
          english: 'Long press to save image',
        },
      },
    },
  },
  getters: {
    appConfig: (state) => state.appConfig,
    loading: (state) => state.loading,
    headerTitle: (state) => state.headerTitle,
    showHeader: (state) => state.showHeader,
    language: (state) => state.language,
    languageInfo: (state) => state.languageInfo,
  },
  mutations: {
    SET_APP_CONFIG: (state, data) => {
      state.appConfig = data;
    },
    SET_LOADING: (state, data) => {
      state.loading = data;
    },
    SET_HEADER_TITLE: (state, data) => {
      state.headerTitle = data;
    },
    SET_SHOW_HEADER: (state, data) => {
      state.showHeader = data;
    },
    SET_LANGUAGE: (state, data) => {
      state.language = data;
    },
  },
  actions: {
    setAppConfig({ commit }, payload) {
      commit('SET_APP_CONFIG', payload);
    },
    setLoading({ commit }, payload) {
      commit('SET_LOADING', payload);
    },
    changeTitle({ commit }, payload) {
      commit('SET_HEADER_TITLE', payload);
    },
    toggleShowHeader({ commit }, payload) {
      commit('SET_SHOW_HEADER', payload);
    },
    toggleLanguage({ commit }, payload) {
      commit('SET_LANGUAGE', payload);
    },
  },
};

export default app;
