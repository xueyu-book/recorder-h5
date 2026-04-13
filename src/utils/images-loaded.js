import imagesLoaded from 'imagesloaded';

export default function loadImages(element) {
  return new Promise((resolve, reject) => {
    const imgLoad = imagesLoaded(element, { background: true });
    imgLoad.on('progress', (instance, image) => {
      console.log('image', image);
    });
    imgLoad.on('done', () => resolve());
    imgLoad.on('fail', () => reject(new Error('img load fail')));
  });
}
