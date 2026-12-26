var posts=["2024/08/25/HexoBlogNo1/","2024/08/25/HexoBlogNo2/","2024/08/25/hello-world/","2024/08/25/m3u8在线播放器/","2024/08/25/一键搭建X-UI面板/","2024/08/04/影视导航/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };