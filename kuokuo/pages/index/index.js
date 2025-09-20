// index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
    data: {
      avatarUrl: '/images/default-avatar.png',
      nickname: '李雷'
    },
  
    // 更换头像
    changeAvatar() {
      wx.chooseMedia({
        count: 1,
        mediaType: ['image'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.setData({ avatarUrl: res.tempFiles[0].tempFilePath });
        }
      });
    },
  
    // 三个功能按钮示例
    askHelp()  { wx.showToast({ title: '求助' });  },
    offerHelp(){ wx.showToast({ title: '提供帮助' }); },
    getLike()  { wx.showToast({ title: '点赞' });  },
  
    onLoad() {
      // 如保留能力图，可在这里绘制
      // this.drawAbility();
    }
  });
  
