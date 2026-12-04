// Plotly vẽ hình trước khi theme xếp xong cột nội dung, nên hình bị rộng hơn khung
// và tràn sang phải. Phát sự kiện resize sau khi trang tải xong để Plotly co hình vừa khung.
window.addEventListener('load', function () {
  window.dispatchEvent(new Event('resize'));
  setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 800);
});
