const app = getApp()
Page({
  data: {
    isAuthorized: false,
    scene:0
  },


  onLoad(options) {
    try {
      var scene = options.scene ? decodeURIComponent(options.scene) : 0;
      this.setData({ scene: scene });
      console.log(scene);
    } catch (e) {
      this.setData({ scene: 0 });
      console.error('decodeURIComponent 失败:', e);
    }
  },
  
  login() {
    if(this.data.scene==0){
      wx.showToast({
        title: '点击太快啦',
        icon: 'none'
      });
      return;
    }
    wx.showLoading({
      title: '登录中...',
    });
    const that = this;
    wx.login({
        success(res) {
            wx.request({
                url: app.url + 'admin/okLogin',
                data: { "code1": res.code,"code2":that.data.scene},
                method: "GET",
                success(res) {
                  wx.hideLoading();
                  if (res.data.code == 200) {
                    that.setData({
                      isAuthorized: true 
                    });
                  }else{
                    wx.showToast({
                      title: res.data.data,
                      icon: 'none'
                    });
                  }
                }
            })
        }
    })
  },

  closeLogin(){
    wx.reLaunch({
      url: '/pages/index/index'
    });
  }




})
