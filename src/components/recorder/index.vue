<style>
body{
  word-wrap: break-word;
  background:#f5f5f5 center top no-repeat;
  background-size: auto 680px;
}
pre{
  white-space:pre-wrap;
}
a{
  text-decoration: none;
  color:#06c;
}
a:hover{
  color:#f00;
}

.main{
  max-width:700px;
  margin:0 auto;
  padding-bottom:80px
}

.mainBox{
  margin-top:12px;
  padding: 12px;
  border-radius: 6px;
  background: #fff;
  --border: 1px solid #0b1;
  box-shadow: 2px 2px 3px #aaa;
}

.btns button{
  display: inline-block;
  cursor: pointer;
  border: none;
  border-radius: 3px;
  background: #0b1;
  color:#fff;
  padding: 0 15px;
  margin:3px 20px 3px 0;
  line-height: 36px;
  height: 36px;
  overflow: hidden;
  vertical-align: middle;
}
.btns button:active{
  background: #0a1;
}
.pd{
  padding:0 0 6px 0;
}
.lb{
  display:inline-block;
  vertical-align: middle;
  background:#00940e;
  color:#fff;
  font-size:14px;
  padding:2px 8px;
  border-radius: 99px;
}
</style>

<template>
  <div class="main">
    <slot name="top" />

    <div class="mainBox">
      <div class="pd">
        类型：{{ type }}
        <span style="margin:0 20px">
          比特率: <input type="text" v-model="bitRate" style="width:60px"> kbps
        </span>
        采样率: <input type="text" v-model="sampleRate" style="width:60px"> hz
      </div>

      <div class="btns">
        <div>
          <button type="button" @click="recOpen">打开录音,请求权限</button>
          <button type="button" @click="recClose">关闭录音,释放资源</button>
        </div>

        <button type="button" @click="recStart">录制</button>
        <button type="button" @click="recStop" style="margin-right:80px">停止</button>

        <span style="display: inline-block;">
          <button type="button" @click="recPause">暂停</button>
          <button type="button" @click="recResume">继续</button>
        </span>
        <span style="display: inline-block;">
          <button type="button" @click="recPlayLast">播放</button>
          <button type="button" @click="recUploadLast">上传</button>
          <button type="button" @click="recDownLast">本地下载</button>
        </span>
      </div>
    </div>

    <div class="mainBox">
      <div style="height:100px;width:300px;border:1px solid #ccc;box-sizing: border-box;display:inline-block;vertical-align:bottom" class="ctrlProcessWave" />
      <div style="height:40px;width:300px;display:inline-block;background:#999;position:relative;vertical-align:bottom">
        <div class="ctrlProcessX" style="height:40px;background:#0B1;position:absolute;" :style="{ width: powerLevel + '%' }" />
        <div class="ctrlProcessT" style="padding-left:50px; line-height:40px; position: relative;">{{ durationTxt + "/" + powerLevel }}</div>
      </div>
    </div>

    <div class="mainBox">
      <!-- 放一个 <audio ></audio> 播放器，标签名字大写，阻止uniapp里面乱编译 -->
      <AUDIO ref="LogAudioPlayer" style="width:100%" />

      <div class="mainLog">
        <div v-for="obj in logs" :key="obj.idx">
          <div :style="{ color: obj.color == 1 ? 'red' : obj.color == 2 ? 'green' : obj.color }">
            <!-- <template v-once> 在v-for里存在的bug，参考：https://v2ex.com/t/625317 -->
            <span v-once>[{{ getTime() }}]</span><span v-html="obj.msg" />

            <template v-if="obj.res">
              {{ intp(obj.res.rec.set.bitRate, 3) }}kbps
              {{ intp(obj.res.rec.set.sampleRate, 5) }}hz
              编码{{ intp(obj.res.blob.size, 6) }}b
              [{{ obj.res.rec.set.type }}]{{ obj.res.durationTxt }}ms

              <button type="button" @click="recdown(obj.idx)">下载</button>
              <button type="button" @click="recplay(obj.idx)">播放</button>

              <span v-html="obj.playMsg" />
              <span v-if="obj.down">
                <span style="color:red">{{ obj.down }}</span>

                没弹下载？试一下链接或复制文本<button type="button" @click="recdown64(obj.idx)">生成Base64文本</button>

                <textarea v-if="obj.down64Val" v-model="obj.down64Val" />
              </span>
            </template>
          </div>
        </div>
      </div>
    </div>

    <slot name="bottom" />
  </div>
</template>

<script>
/* eslint-disable */
// 加载必须要的core，demo简化起见采用的直接加载类库，实际使用时应当采用异步按需加载
import Recorder from 'recorder-core';
// 需要使用到的音频格式编码引擎的js文件统统加载进来，这些引擎文件会比较大
import 'recorder-core/src/engine/mp3';
import 'recorder-core/src/engine/mp3-engine';
// 可选的扩展
import 'recorder-core/src/extensions/waveview';

export default {
  data() {
    return {
      type: 'mp3',
      bitRate: 16,
      sampleRate: 16000,

      duration: 0,
      durationTxt: '0',
      powerLevel: 0,

      logs: [],
    };
  },
  created() {
    this.Rec = Recorder;
  },
  methods: {
    recOpen() {
      const This = this;
      const rec = this.rec = Recorder({
        type: This.type,
        bitRate: +This.bitRate,
        sampleRate: +This.sampleRate,
        onProcess(buffers, powerLevel, duration, sampleRate) {
          This.duration = duration;
          This.durationTxt = This.formatMs(duration, 1);
          This.powerLevel = powerLevel;

          This.wave.input(buffers[buffers.length - 1], powerLevel, sampleRate);
        },
      });

      rec.open(() => {
        This.reclog(`已打开:${This.type } ${ This.sampleRate }hz ${ This.bitRate }kbps`, 2);

        This.wave = Recorder.WaveView({ elem: '.ctrlProcessWave' });
      }, (msg, isUserNotAllow) => {
        This.reclog(`${isUserNotAllow ? 'UserNotAllow，' : ''}打开失败：${msg}`, 1);
      });
    },
    recClose() {
      const { rec } = this;
      this.rec = null;
      if (rec) {
        rec.close();
        this.reclog('已关闭');
      } else {
        this.reclog('未打开录音', 1);
      }
    },
    recStart() {
      if (!this.rec || !Recorder.IsOpen()) {
        this.reclog('未打开录音', 1);
        return;
      }
      this.rec.start();

      const { set } = this.rec;
      this.reclog(`录制中：${set.type } ${ set.sampleRate }hz ${ set.bitRate }kbps`);
    },
    recPause() {
      if (this.rec && Recorder.IsOpen()) {
        this.rec.pause();
      } else {
        this.reclog('未打开录音', 1);
      }
    },
    recResume() {
      if (this.rec && Recorder.IsOpen()) {
        this.rec.resume();
      } else {
        this.reclog('未打开录音', 1);
      }
    },
    recStop() {
      if (!(this.rec && Recorder.IsOpen())) {
        this.reclog('未打开录音', 1);
        return;
      }

      const This = this;
      const { rec } = This;
      rec.stop((blob, duration) => {
        This.reclog('已录制:', '', {
          blob,
          duration,
          durationTxt: This.formatMs(duration),
          rec,
        });
      }, (s) => {
        This.reclog(`录音失败：${s}`, 1);
      });
    },


    recPlayLast() {
      if (!this.recLogLast) {
        this.reclog('请先录音，然后停止后再播放', 1);
        return;
      }
      this.recplay(this.recLogLast.idx);
    },
    recUploadLast() {
      if (!this.recLogLast) {
        this.reclog('请先录音，然后停止后再上传', 1);
        return;
      }
      const This = this;
      const { blob } = this.recLogLast.res;

      // 本例子假设使用原始XMLHttpRequest请求方式，实际使用中自行调整为自己的请求方式
      // 录音结束时拿到了blob文件对象，可以用FileReader读取出内容，或者用FormData上传
      const api = 'https://xx.xx/test_request';
      let xhr;
      const onreadystatechange = function (title) {
        return function () {
          if (xhr.readyState == 4) {
            if (xhr.status == 200) {
              This.reclog(`${title}上传成功`, 2);
            } else {
              This.reclog(`${title}没有完成上传，演示上传地址无需关注上传结果，只要浏览器控制台内Network面板内看到的请求数据结构是预期的就ok了。`, '#d8c1a0');

              console.error(`${title}上传失败`, xhr.status, xhr.responseText);
            }
          }
        };
      };
      This.reclog(`开始上传到${api }，请求稍后...`, '#f60');

      /** *方式一：将blob文件转成base64纯文本编码，使用普通application/x-www-form-urlencoded表单上传** */
      const reader = new FileReader();
      reader.onloadend = function () {
        let postData = '';
        postData += `mime=${ encodeURIComponent(blob.type)}`;// 告诉后端，这个录音是什么格式的，可能前后端都固定的mp3可以不用写
        postData += `&upfile_b64=${ encodeURIComponent((/.+;\s*base64\s*,\s*(.+)$/i.exec(reader.result) || [])[1])}`; // 录音文件内容，后端进行base64解码成二进制
        // ...其他表单参数

        xhr = new XMLHttpRequest();
        xhr.open('POST', api);
        xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
        xhr.onreadystatechange = onreadystatechange('上传方式一【Base64】');
        xhr.send(postData);
      };
      reader.readAsDataURL(blob);

      /** *方式二：使用FormData用multipart/form-data表单上传文件** */
      const form = new FormData();
      form.append('upfile', blob, 'recorder.mp3'); // 和普通form表单并无二致，后端接收到upfile参数的文件，文件名为recorder.mp3
      // ...其他表单参数

      xhr = new XMLHttpRequest();
      xhr.open('POST', api);
      xhr.onreadystatechange = onreadystatechange('上传方式二【FormData】');
      xhr.send(form);
    },
    recDownLast() {
      if (!this.recLogLast) {
        this.reclog('请先录音，然后停止后再下载', 1);
        return;
      }
      this.recdown(this.recLogLast.idx);
    },


    reclog(msg, color, res) {
      const obj = {
        idx: this.logs.length,
        msg,
        color,
        res,

        playMsg: '',
        down: 0,
        down64Val: '',
      };
      if (res && res.blob) {
        this.recLogLast = obj;
      }
      this.logs.splice(0, 0, obj);
    },
    recplay(idx) {
      const This = this;
      const o = this.logs[this.logs.length - idx - 1];
      o.play = (o.play || 0) + 1;
      const logmsg = function (msg) {
        o.playMsg = `<span style="color:green">${ o.play }</span> ${ This.getTime() } ${ msg}`;
      };
      logmsg('');

      const audio = this.$refs.LogAudioPlayer;
      audio.controls = true;
      if (!(audio.ended || audio.paused)) {
        audio.pause();
      }
      audio.onerror = function (e) {
        logmsg(`<span style="color:red">播放失败[${audio.error.code}]${audio.error.message}</span>`);
      };
      // eslint-disable-next-line no-undef
      audio.src = (window.URL || webkitURL).createObjectURL(o.res.blob);
      audio.play();
    },
    recdown(idx) {
      let o = this.logs[this.logs.length - idx - 1];
      o.down = (o.down || 0) + 1;

      o = o.res;
      const name = `rec-${ o.duration }ms-${ o.rec.set.bitRate || '-' }kbps-${ o.rec.set.sampleRate || '-' }hz.${ o.rec.set.type || (/\w+$/.exec(o.blob.type) || [])[0] || 'unknown'}`;
      const downA = document.createElement('A');
      // eslint-disable-next-line no-undef
      downA.href = (window.URL || webkitURL).createObjectURL(o.blob);
      downA.download = name;
      downA.click();
    },
    recdown64(idx) {
      const o = this.logs[this.logs.length - idx - 1];
      const reader = new FileReader();
      reader.onloadend = function () {
        o.down64Val = reader.result;
      };
      reader.readAsDataURL(o.res.blob);
    },
    getTime() {
      const now = new Date();
      const t = `${(`0${now.getHours()}`).substr(-2)
      }:${(`0${now.getMinutes()}`).substr(-2)
      }:${(`0${now.getSeconds()}`).substr(-2)}`;
      return t;
    },
    formatMs(ms, all) {
      let msVal = ms;
      const ss = msVal % 1000;
      msVal = (msVal - ss) / 1000;
      const s = msVal % 60;
      msVal = (msVal - s) / 60;
      const m = msVal % 60;
      msVal = (msVal - m) / 60;
      const h = msVal;
      const t = (h ? `${h }:` : '')
        + (all || h + m ? `${(`0${m}`).substr(-2) }:` : '')
        + (all || h + m + s ? `${(`0${s}`).substr(-2) }″` : '')
        + (`00${ss}`).substr(-3);
      return t;
    },
    intp(s, len) {
      let val = s == null ? '-' : `${s}`;
      if (val.length >= len) return val;
      return (`_______${val}`).substr(-len);
    },
  },
};
</script>
