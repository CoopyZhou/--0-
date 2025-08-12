// pages/color/color.js
Page({
  data: {
    bgColor: '#FFFFFF',   // default background
    showButtons: true     // show bar initially
  },

  // tap center to toggle button bar
  toggleButtons() {
    this.setData({ showButtons: !this.data.showButtons });
  },

  // tap a button to change background color
  setColor(e) {
    const color = e.currentTarget.dataset.color;
    this.setData({ bgColor: color });
  }
});