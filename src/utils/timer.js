/* eslint-disable max-classes-per-file */

/**
 * 定时器类
 * 用于管理周期性执行的回调函数
 */
export class Timer {
  constructor(delay) {
    this.queue = [];
    this.stop = false;
    this.timerId = null;
    this.delay = delay;
    this.createTimer(delay);
  }

  createTimer(delay) {
    const self = this;
    let first = true;

    function runCallBack() {
      if (self.stop) return;

      // 记录开始时间
      const start = Date.now();
      self.queue.forEach((cb) => {
        // 执行队列中所有回调函数
        cb();
      });

      if (!self.stop) {
        // 未结束则继续递归
        const cost = Date.now() - start;
        // 矫正阻塞时差
        let duration = delay;
        if (!first) {
          duration = cost > delay ? cost - delay : delay;
        }
        self.timerId = setTimeout(runCallBack, duration);
      }
    }

    runCallBack();
    first = false;
  }

  add(cb) {
    this.queue.push(cb);
    this.stop = false;
    // 返回当前index，用于remove时定位
    return this.queue.length - 1;
  }

  remove(index) {
    this.queue.splice(index, 1);
    if (this.queue.length === 0) {
      this.stop = true;
    }
  }

  /**
   * 销毁定时器，清理所有资源
   */
  destroy() {
    this.stop = true;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.queue = [];
  }
}

/**
 * 定时器池
 * 用于管理和复用相同延迟的定时器
 */
export class TimePool {
  constructor() {
    this.pool = {};
  }

  getTimer(delay) {
    const t = this.pool[delay];
    if (t) {
      return t;
    }
    this.pool[delay] = new Timer(delay);
    return this.pool[delay];
  }

  removeTimer(delay) {
    if (this.pool[delay]) {
      this.pool[delay].destroy();
      delete this.pool[delay];
    }
  }

  /**
   * 销毁所有定时器
   */
  destroyAll() {
    Object.keys(this.pool).forEach((delay) => {
      this.pool[delay].destroy();
    });
    this.pool = {};
  }
}

// 默认定时器池实例
const defaultTimePool = new TimePool();

export default defaultTimePool;
