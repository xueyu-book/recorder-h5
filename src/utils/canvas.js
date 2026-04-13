import html2canvas from 'html2canvas';
import imagesLoaded from 'imagesloaded';

export function htmlToCanvas(element, opts) {
  // 获取容器实际渲染尺寸，scale: 2 确保输出 2 倍尺寸（594×885.5 → 1188×1771）
  const options = {
    ...opts,
    useCORS: true,
    scale: 2,
    width: element.offsetWidth,
    height: element.offsetHeight,
  };

  return new Promise(async (resolve, reject) => {
    const imgLoad = imagesLoaded(element, { background: true });
    imgLoad.on('done', async () => {
      setTimeout(async () => {
        const canvas = await html2canvas(element, options);
        return resolve(canvas);
      }, 500);
    });
    imgLoad.on('fail', () => reject(new Error('img load fail')));
  });
}

export function canvasToImage(canvas) {
  const img = new Image();
  img.crossOrigin = 'Anonymous';
  img.className = 'result-img';
  img.src = canvas.toDataURL('image/png');
  return img;
}
