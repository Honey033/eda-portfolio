const header = document.querySelector(".site-header");
const cursor = document.querySelector(".cursor-stamp");
const hoverTargets = document.querySelectorAll("a, button, .work-card, .case-card, .case-media img, .object");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
);

reveals.forEach((item) => revealObserver.observe(item));

if (cursor && window.matchMedia("(pointer: fine)").matches) {
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  const animateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    requestAnimationFrame(animateCursor);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.classList.add("is-visible");
    },
    { passive: true },
  );

  window.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));

hoverTargets.forEach((target) => {
    target.addEventListener("pointerenter", () => cursor.classList.add("is-hovering"));
    target.addEventListener("pointerleave", () => cursor.classList.remove("is-hovering"));
  });

  animateCursor();
}

document.querySelectorAll(".auto-play-video").forEach((video) => {
  video.muted = true;
  video.playsInline = true;
  video.play().catch(() => {
    video.setAttribute("controls", "true");
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox?.querySelector(".lightbox-media img");
const lightboxGallery = lightbox?.querySelector(".lightbox-gallery");
const lightboxKicker = lightbox?.querySelector(".lightbox-kicker");
const lightboxTitle = lightbox?.querySelector(".lightbox-copy h2");
const lightboxText = lightbox?.querySelector(".lightbox-copy p");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
let lightboxBgVideo = null;
let projectCarouselTimers = [];

const cartierMedia = [
  "所有图片/（提取图片）作品集/carier/Cartier礼盒PC膜透明版.png",
  "所有图片/（提取图片）作品集/carier/Weixin Image_20260509234538_823_22 2.jpg",
  "所有图片/（提取图片）作品集/carier/gp相框场景.png",
  "所有图片/（提取图片）作品集/carier/仅一个需要p.png",
  "所有图片/（提取图片）作品集/carier/木相框豹纹肌理真实版.png",
  "所有图片/（提取图片）作品集/carier/桌面俯拍花环场景.png",
  "所有图片/（提取图片）作品集/carier/红色礼盒PC膜透明版.png",
  "所有图片/（提取图片）作品集/carier/绳结1.png",
  "所有图片/（提取图片）作品集/carier/绳结2.png"
];

const cartierStampMedia = [
  "所有图片/（提取图片）作品集/carier/叠色印章/合集调色板_Artboard 1-03.jpg",
  "所有图片/（提取图片）作品集/carier/叠色印章/合集调色板_Artboard 1-04.jpg",
  "所有图片/（提取图片）作品集/carier/叠色印章/合集调色板_Artboard 2 copy 3.jpg",
  "所有图片/（提取图片）作品集/carier/叠色印章/合集调色板_Artboard 2.jpg"
];

const cartierPaperMedia = [
  "所有图片/（提取图片）作品集/carier/纸雕/纸雕.png",
  "所有图片/（提取图片）作品集/carier/纸雕/纸雕1.png",
  "所有图片/（提取图片）作品集/carier/纸雕/纸雕2.png",
  "所有图片/（提取图片）作品集/carier/纸雕/纸雕4.png"
];

const noThornMedia = [
  "所有图片/（提取图片）作品集/无刺/第11页-53.PNG",
  "所有图片/（提取图片）作品集/无刺/第11页-54.PNG",
  "所有图片/（提取图片）作品集/无刺/第11页-55.PNG",
  "所有图片/（提取图片）作品集/无刺/第11页-56.PNG",
  "所有图片/（提取图片）作品集/无刺/第12页-57.PNG",
  "所有图片/（提取图片）作品集/无刺/第12页-58.PNG",
  "所有图片/（提取图片）作品集/无刺/第2页-3.PNG",
  "所有图片/（提取图片）作品集/无刺/第5页-13.PNG",
  "所有图片/（提取图片）作品集/无刺/第5页-14.PNG",
  "所有图片/（提取图片）作品集/无刺/第5页-15.PNG",
  "所有图片/（提取图片）作品集/无刺/第6页-32.PNG",
  "所有图片/（提取图片）作品集/无刺/第7页-33.PNG",
  "所有图片/（提取图片）作品集/无刺/ui 带音频.mp4",
  "所有图片/（提取图片）作品集/无刺/滚动大海报12.28.mp4",
  "所有图片/（提取图片）作品集/无刺/蒙版变换视频.mp4",
  "所有图片/（提取图片）作品集/无刺/无刺宣传视频.mov"
];

const noThornIpMedia = [
  "所有图片/（提取图片）作品集/无刺/IP/NFT海报.png",
  "所有图片/（提取图片）作品集/无刺/IP/卡片-02.png",
  "所有图片/（提取图片）作品集/无刺/IP/卡片-03.png",
  "所有图片/（提取图片）作品集/无刺/IP/卡片-04.png",
  "所有图片/（提取图片）作品集/无刺/IP/卡片-05.png",
  "所有图片/（提取图片）作品集/无刺/IP/卡片-06.png",
  "所有图片/（提取图片）作品集/无刺/IP/卡片-07.png"
];

const tclMedia = [
  "所有图片/（提取图片）作品集/sports five/第15页-61.PNG",
  "所有图片/（提取图片）作品集/sports five/第16页-63.PNG",
  "所有图片/（提取图片）作品集/sports five/第17页-65.PNG",
  "所有图片/（提取图片）作品集/sports five/第17页-66.PNG",
  "所有图片/（提取图片）作品集/sports five/第18页-68.PNG",
  "所有图片/（提取图片）作品集/sports five/第19页-69.PNG",
  "所有图片/（提取图片）作品集/sports five/第19页-70.PNG",
  "所有图片/（提取图片）作品集/sports five/第19页-71.PNG"
];

const wuyuMedia = [
  "所有图片/（提取图片）作品集/wuYU/第25页-88.PNG",
  "所有图片/（提取图片）作品集/wuYU/第25页-89.PNG",
  "所有图片/（提取图片）作品集/wuYU/第26页-90.PNG",
  "所有图片/（提取图片）作品集/wuYU/第26页-91.PNG",
  "所有图片/（提取图片）作品集/wuYU/第27页-96.PNG",
  "所有图片/（提取图片）作品集/wuYU/第28页-106.PNG",
  "所有图片/（提取图片）作品集/wuYU/第29页-107.PNG",
  "所有图片/（提取图片）作品集/wuYU/第29页-108.PNG",
  "所有图片/（提取图片）作品集/wuYU/第30页-109.PNG"
];

const wuyuLogoMedia = [
  "所有图片/（提取图片）作品集/wuYU/LOGO/第26页-92.PNG",
  "所有图片/（提取图片）作品集/wuYU/LOGO/第26页-93.PNG",
  "所有图片/（提取图片）作品集/wuYU/LOGO/第26页-94.PNG",
  "所有图片/（提取图片）作品集/wuYU/LOGO/第26页-95.PNG"
];

const wuyuIpMedia = [
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-97.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-98.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-99.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-100.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-101.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-102.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-103.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-104.PNG",
  "所有图片/（提取图片）作品集/wuYU/IPwuyu/第28页-105.PNG"
];

const dollMedia = [
  "所有图片/（提取图片）作品集/哥宝宝/第31页-111.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第31页-112.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第32页-115.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第32页-116.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第33页-117.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第34页-118.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第34页-119.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第35页-120.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第35页-121.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第35页-122.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第35页-123.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第36页-124.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第37页-125.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第38页-126.PNG",
  "所有图片/（提取图片）作品集/哥宝宝/第38页-127.PNG"
];

const botanyMedia = [
  "所有图片/（提取图片）作品集/四季/第39页-129.PNG",
  "所有图片/（提取图片）作品集/四季/第40页-136.PNG",
  "所有图片/（提取图片）作品集/四季/第42页-140.PNG",
  "所有图片/（提取图片）作品集/四季/第42页-141.PNG",
  "所有图片/（提取图片）作品集/四季/第43页-142.PNG",
  "所有图片/（提取图片）作品集/四季/第44页-143.PNG",
  "所有图片/（提取图片）作品集/四季/第44页-144.PNG",
  "所有图片/（提取图片）作品集/四季/第45页-145.PNG"
];

const botanyPackagingMedia = [
  "所有图片/（提取图片）作品集/四季/包装/第40页-130.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第40页-131.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第40页-132.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第40页-133.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第40页-134.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第40页-135.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第40页-137.PNG",
  "所有图片/（提取图片）作品集/四季/包装/第41页-138.PNG"
];

const curseMedia = [
  "所有图片/（提取图片）作品集/诅咒池/第46页-146.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第46页-147.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第46页-148.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第47页-149.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第47页-150.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第47页-151.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第48页-152.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第48页-153.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第49页-154.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第49页-155.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第49页-156.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第49页-157.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第50页-158.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第50页-159.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第51页-163.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第52页-176.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第52页-177.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第52页-178.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第52页-179.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第52页-180.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第52页-181.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第53页-182.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第53页-183.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第53页-184.PNG",
  "所有图片/（提取图片）作品集/诅咒池/第53页-185.PNG",
  "所有图片/（提取图片）作品集/诅咒池/video.mp4"
];

const curseBookMedia = [
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-164.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-165.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-166.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-167.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-168.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-169.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-170.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-171.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-172.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-173.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-174.PNG",
  "所有图片/（提取图片）作品集/诅咒池/书记/第51页-175.PNG"
];

const illustrationMedia = [
  "所有图片/（提取图片）作品集/第55页-200.PNG",
  "所有图片/（提取图片）作品集/第55页-201.PNG",
  "所有图片/（提取图片）作品集/第55页-202.PNG",
  "所有图片/（提取图片）作品集/图片生成-1772376813206.png",
  "所有图片/（提取图片）作品集/图片生成-1772376955866.png",
  "所有图片/（提取图片）作品集/图片生成-1772378345715.png",
  "所有图片/（提取图片）作品集/图片生成-1772378422170.png",
  "所有图片/（提取图片）作品集/图片生成-1772378463430.png",
  "所有图片/（提取图片）作品集/图片生成-1772417429998.png",
  "所有图片/（提取图片）作品集/图片生成-1772417769914.png",
  "所有图片/（提取图片）作品集/图片生成-1772418499825.png",
  "所有图片/（提取图片）作品集/图片生成-1772419609273.png"
];


const isVideoSource = (src) => /\.(mp4|mov|webm|m4v)$/i.test(src);
const asMedia = (src) => ({ type: isVideoSource(src) ? "video" : "image", src });

const projectGalleries = {
  cartier: {
    kicker: "01 / Luxury Pop-up",
    title: "Cartier 27年年框全国快闪活动",
    text: "Cartier 27年年框全国快闪活动，为 Cartier 针对 CNY（中国新年）、七夕、520、中秋等活动节点专门设置的活动内容以及视觉物料。 / A nationwide Cartier year-round pop-up experience for CNY, Qixi, 520, Mid-Autumn Festival and other seasonal moments, covering event concepts and visual materials.",
    carousels: [
      {
        kicker: "Layered Stamp System",
        title: "Cartier / 叠色印章",
        media: cartierStampMedia.map(asMedia),
      },
      {
        kicker: "Paper Sculpture",
        title: "Cartier / 纸雕",
        media: cartierPaperMedia.map(asMedia),
      },
    ],
    media: cartierMedia.map(asMedia),
  },
  "no-thorn": {
    kicker: "02 / Brand Identity + Motion",
    title: "NO THORN 品牌识别设计",
    text: "NO THORN 是网易放刺团队发起的数字化音乐节项目，以小程序与移动端页面为主要入口，旨在为年轻用户打造一个线上线下一体化的音乐节体验平台。 / NO THORN is a digital music festival project initiated by NetEase Fangci, using mini-program and mobile pages as key entrances to create an online-to-offline music festival experience for young users.",
    carousels: [
      {
        kicker: "IP Character System",
        title: "NO THORN / IP",
        media: noThornIpMedia.map(asMedia),
      },
    ],
    media: noThornMedia.map(asMedia),
  },
  tcl: {
    kicker: "03 / Event Design",
    title: "TCL 亚洲赛事设计",
    text: "TCL 与 2023 杭州亚运会及 FIBA 女篮世界杯的品牌联合推广设计，负责整体视觉物料的创意与落地执行，包括海报、产品包装、广告板、数字营销素材等。 / A co-branded promotional design project for TCL, the 2023 Hangzhou Asian Games and the FIBA Women's Basketball World Cup, covering posters, packaging, advertising boards and digital marketing assets.",
    media: tclMedia.map(asMedia),
  },
  wuyu: {
    kicker: "04 / Brand Identity",
    title: "WUYU 雾屿品牌识别设计",
    text: "在长寿路运营两年之久的大型咖啡&水烟品牌，“雾屿”旨在繁忙的都市中构筑一座精神的“避难所”，为疲乏的心绪提供一个补给站。 / WUYU is a large coffee and shisha brand that operated on Changshou Road for two years, creating a mental refuge and a place of restoration within a busy urban environment.",
    carousels: [
      {
        kicker: "Logo System",
        title: "WUYU / LOGO",
        media: wuyuLogoMedia.map(asMedia),
      },
      {
        kicker: "IP System",
        title: "WUYU / IPwuyu",
        media: wuyuIpMedia.map(asMedia),
      },
    ],
    media: wuyuMedia.map(asMedia),
  },
  doll: {
    kicker: "05 / Social Visual Communication",
    title: "你是我的“崽”“宝宝”“哥”",
    text: "社会议题导向的视觉传播设计，涉及纸媒、多媒体、空间设计与字体设计。项目以 BJD 娃圈为切入点，讨论社交圈层化、人际关系疏离与情感利益化现象。 / A socially-engaged visual communication project across print, multimedia, spatial design and type design, using the BJD doll community to explore emotional distance and the commodification of relationships.",
    media: dollMedia.map(asMedia),
  },
  botany: {
    kicker: "06 / Pop-up Activity Design",
    title: "四时本草·城市疗愈站",
    text: "该项目针对海外市场对中医文化存在的认知壁垒与刻板印象，以伦敦街头菜市场为生活化传播场景，将中医理念赋能常见蔬果，传播医饮食文化。 / This pop-up responds to overseas stereotypes around Chinese medicine by using London street markets as everyday cultural scenes, translating food therapy ideas into accessible vegetable and fruit experiences.",
    carousels: [
      {
        kicker: "Packaging System",
        title: "四时本草 / 包装",
        media: botanyPackagingMedia.map(asMedia),
      },
    ],
    media: botanyMedia.map(asMedia),
  },
  curse: {
    kicker: "07 / Spatial Pop-up Activity + Video",
    title: "诅咒池",
    text: "马桶是人们排出身体废弃物的地方。项目将这一排泄容器转化为现实中的“诅咒池”，承载、接纳并释放情绪与诅咒，让说不出口的情绪有地方被丢弃、被看见。 / The toilet is transformed into a real-world Curse Pool, an installation that receives and releases negative emotions, giving unspeakable feelings a place to be discarded and seen.",
    backgroundVideo: "所有图片/（提取图片）作品集/诅咒池/背景底.mp4",
    carousels: [
      {
        kicker: "Booklet System",
        title: "诅咒池 / 书记",
        compact: true,
        media: curseBookMedia.map(asMedia),
      },
    ],
    media: curseMedia.map(asMedia),
  },
  illustration: {
    kicker: "08 / Illustration + AIGC",
    title: "手绘插画&AI生图",
    text: "项目包含 AI 短视频、厚涂人物插画、矢量插画与手绘视觉探索，呈现传统绘画能力与 AIGC 图像生成之间的混合创作路径。 / A collection of AI short-video visuals, painterly character illustrations, vector illustration and hand-drawn experiments, exploring hybrid image making between drawing and AIGC.",
    media: illustrationMedia.map(asMedia),
  },
};

const projectDescriptions = {
  "assets/portfolio/no-thorn-materials.jpg": {
    kicker: "NO THORN / Brand System",
    title: "NO THORN Electronic Music Festival",
    text: "A digital music festival identity for NetEase Fangci, built around young users, fruit-and-vegetable IP characters, posters, mobile interfaces, and event materials.",
  },
  "assets/portfolio/no-thorn-mobile-ui.png": {
    kicker: "NO THORN / Mobile UI",
    title: "IP Interaction Flow",
    text: "The mobile interface connects music festival participation, character interaction, and lightweight task experiences into a playful digital entry point.",
  },
  "assets/portfolio/wuyu-storefront.jpg": {
    kicker: "WUYU / Branding",
    title: "No Worries Brand Collateral",
    text: "A coffee and shisha brand identity using fog, island, and resting-body metaphors to create a relaxed urban escape across packaging and retail materials.",
  },
  "assets/portfolio/wuyu-logo-object.png": {
    kicker: "WUYU / IP Symbol",
    title: "No Worries Character Mark",
    text: "The simplified reclining figure becomes a soft brand icon, translating the idea of rest, emotional release, and temporary escape into a memorable symbol.",
  },
  "assets/portfolio/botany-market-activation.jpg": {
    kicker: "Four Seasons Herbal Station / Pop-up",
    title: "Market-Based Healing Scene",
    text: "A London market pop-up translating Chinese herbal knowledge into an accessible daily scene through food, packaging, installation, and participatory performance.",
  },
  "assets/portfolio/botany-illustration-board.jpg": {
    kicker: "Four Seasons Herbal Station / Illustration",
    title: "Food Therapy Illustration System",
    text: "Seasonal ingredients, herbal functions, and myth-based storytelling are turned into visual materials that help audiences understand Chinese food therapy.",
  },
  "assets/portfolio/curse-pool-build.jpg": {
    kicker: "The Curse Pool / Installation",
    title: "Interactive Toilet Installation",
    text: "A Goldsmiths x NetEase game and installation project using the metaphor of an emotional toilet to turn anonymous negativity into a physical ritual.",
  },
  "assets/portfolio/curse-handbook-shape.png": {
    kicker: "The Curse Pool / Print",
    title: "Toilet-Shaped Handbook",
    text: "The printed handbook borrows the toilet silhouette, extending the project’s playful concept into object design and workshop materials.",
  },
  "assets/portfolio/tcl-campaign-board.jpg": {
    kicker: "TCL / Campaign",
    title: "Asian Games Campaign Visual",
    text: "A sports campaign visual system for TCL, connecting brand recognition with competition energy across outdoor, product, and digital communication.",
  },
  "assets/portfolio/meiko-campaign.jpg": {
    kicker: "Esports / Key Visual",
    title: "MEIKO Campaign Image",
    text: "An esports advertising visual combining player image retouching, product focus, and social media communication for a high-impact campaign asset.",
  },
  "assets/wrapping-render.jpg": {
    kicker: "Cartier / Art of Wrapping",
    title: "Boutique Gifting Render",
    text: "A red-and-gold visual direction for Cartier boutique wrapping, using refined botanical motifs and premium material cues to enhance gifting ritual.",
  },
  "assets/paper-lattice-box.jpg": {
    kicker: "Cartier / Paper Cutting",
    title: "Panthere Lattice Box",
    text: "A paper-cutting greeting box combining Cartier panther imagery with layered Chinese lattice structure, designed for a tactile in-boutique experience.",
  },
  "assets/stamp-city-system.jpg": {
    kicker: "Cartier / Stamp System",
    title: "City Roaming Stamp",
    text: "A 520 stamp-collection concept connecting Cartier boutiques across cities through collectible landmarks, romance, and brand interaction.",
  },
  "assets/paper-cutting-research.jpg": {
    kicker: "Cartier / Paper Cutting",
    title: "Paper Texture Research",
    text: "Layered red paper, warm light, and delicate cutout details establish the tactile mood for the paper-cutting experience.",
  },
  "assets/paper-panther-forms.jpg": {
    kicker: "Cartier / Paper Cutting",
    title: "Panther Form Exploration",
    text: "Cartier’s panther is translated into layered foliage and sculptural paper forms, balancing brand heritage with Chinese craft references.",
  },
  "assets/wrapping-stamp-detail.png": {
    kicker: "Cartier / Graphic Detail",
    title: "Gilded Botanical Motif",
    text: "A refined stamp-like visual detail using linework, dots, and gold accents to connect packaging, gifting, and boutique touchpoints.",
  },
  "assets/stamp-shanghai.png": {
    kicker: "Cartier / Stamp",
    title: "Shanghai Stamp",
    text: "A city landmark illustration designed as part of the Cartier stamp journey, using a bright collectible graphic language.",
  },
  "assets/stamp-beijing.jpg": {
    kicker: "Cartier / Stamp",
    title: "Beijing Stamp",
    text: "A Beijing-themed stamp motif that turns urban architecture into a compact romantic souvenir for the boutique route.",
  },
  "assets/stamp-shenzhen.jpg": {
    kicker: "Cartier / Stamp",
    title: "Shenzhen Stamp",
    text: "A fresh green stamp illustration for Shenzhen, extending the city series with botanical energy and lightness.",
  },
  "assets/process-fashion-sketch-board.jpg": {
    kicker: "Cartier / Process",
    title: "Fashion Sketch Research Board",
    text: "Reference gathering and sketch direction for a boutique portrait interaction, clarifying style, posture, and jewelry emphasis.",
  },
  "assets/process-jewel-portrait.jpg": {
    kicker: "Cartier / Fashion Sketch",
    title: "Artistic Jewel Portrait",
    text: "A boutique interaction concept where illustrators create portraits for clients while weaving selected jewelry into the composition.",
  },
  "assets/process-color-sketch.jpg": {
    kicker: "Cartier / Process",
    title: "Line Draft",
    text: "A concise sketch style exploring gesture, facial expression, and a soft editorial tone before final visual production.",
  },
  "assets/process-wash-sketch.jpg": {
    kicker: "Cartier / Process",
    title: "Color Draft",
    text: "A color-block portrait draft testing warmer tones and a more expressive fashion illustration direction.",
  },
  "assets/scene-lantern-render.jpg": {
    kicker: "Cartier / Scene Render",
    title: "Golden Lock Lantern",
    text: "A Chinese New Year wishing lantern concept using Cartier red and gold, designed as a festive boutique craft object.",
  },
  "assets/scene-table-render.jpg": {
    kicker: "Cartier / Scene Render",
    title: "Dian Cha Table Scene",
    text: "A calm tea-craft scene with bamboo, ceramic objects, and floral details, creating a quiet handmade Cartier experience.",
  },
  "assets/scene-bar-render.jpg": {
    kicker: "Cartier / Scene Render",
    title: "Cocktail Celebration Detail",
    text: "A botanical cocktail styling direction inspired by high jewelry color, rainforest motifs, and celebration rituals.",
  },
  "assets/scene-lion-blessing.jpg": {
    kicker: "Cartier / Scene Render",
    title: "Lion Blessing Workshop",
    text: "A craft-based Chinese New Year interaction where clients paint a lion figurine, blending cultural ritual and Cartier motifs.",
  },
  "assets/lantern-object.jpg": {
    kicker: "Cartier / Object",
    title: "Lantern Object Detail",
    text: "A small festive object designed as a visual punctuation point within the broader Cartier in-boutique experience system.",
  },
};

const readableTitle = (src) => {
  const file = src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Work Detail";
  return file.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const playVideoFullscreen = async (video) => {
  try {
    video.muted = false;
    if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else if (video.requestFullscreen) {
      await video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    }
    await video.play();
  } catch {
    video.setAttribute("controls", "true");
    video.play();
  }
};

const clearProjectCarousel = () => {
  projectCarouselTimers.forEach((timer) => window.clearInterval(timer));
  projectCarouselTimers = [];
};

const createProjectCarousel = (carousel) => {
  const items = carousel.media.filter((item) => item.type === "image");
  const wrapper = document.createElement("section");
  wrapper.className = "project-carousel";
  if (carousel.compact) wrapper.classList.add("is-compact");

  if (!items.length) return wrapper;

  let index = 0;
  const heading = document.createElement("div");
  heading.className = "project-carousel-head";

  const kicker = document.createElement("span");
  kicker.textContent = carousel.kicker;

  const title = document.createElement("strong");
  title.textContent = carousel.title;

  const frame = document.createElement("div");
  frame.className = "project-carousel-frame";

  const image = document.createElement("img");
  image.src = items[index].src;
  image.alt = `${carousel.title} ${index + 1}`;
  image.loading = "lazy";

  const prev = document.createElement("button");
  prev.className = "project-carousel-button is-prev";
  prev.type = "button";
  prev.setAttribute("aria-label", "Previous IP image");
  prev.textContent = "Prev";

  const next = document.createElement("button");
  next.className = "project-carousel-button is-next";
  next.type = "button";
  next.setAttribute("aria-label", "Next IP image");
  next.textContent = "Next";

  const count = document.createElement("span");
  count.className = "project-carousel-count";

  const render = () => {
    image.classList.remove("is-active");
    window.requestAnimationFrame(() => {
      image.src = items[index].src;
      image.alt = `${carousel.title} ${index + 1}`;
      count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
      image.classList.add("is-active");
    });
  };

  const move = (direction) => {
    index = (index + direction + items.length) % items.length;
    render();
  };

  prev.addEventListener("click", (event) => {
    event.stopPropagation();
    move(-1);
  });

  next.addEventListener("click", (event) => {
    event.stopPropagation();
    move(1);
  });

  heading.append(kicker, title);
  frame.append(prev, image, next);
  wrapper.append(heading, frame, count);
  render();

  const timer = window.setInterval(() => move(1), 3600);
  projectCarouselTimers.push(timer);
  wrapper.addEventListener("pointerenter", clearProjectCarousel);

  return wrapper;
};

const openLightbox = (image) => {
  if (!lightbox || !lightboxImage || !lightboxGallery || !lightboxKicker || !lightboxTitle || !lightboxText) return;
  const src = image.getAttribute("src");
  const caption = image.closest("figure")?.querySelector("figcaption");
  const captionKicker = caption?.querySelector("span")?.textContent?.trim();
  const captionTitle = caption?.querySelector("strong")?.textContent?.trim();
  const info = projectDescriptions[src] ?? {
    kicker: captionKicker || "Selected Work",
    title: captionTitle || image.alt || readableTitle(src),
    text: "A selected visual asset from eda's portfolio. Clicked images are shown in full proportion here so the complete composition can be viewed without cropping.",
  };

  lightbox.classList.remove("is-project");
  lightbox.classList.remove("is-curse");
  clearProjectCarousel();
  lightboxBgVideo?.remove();
  lightboxBgVideo = null;
  lightboxGallery.replaceChildren();
  lightboxImage.src = src;
  lightboxImage.alt = image.alt || info.title;
  lightboxKicker.textContent = info.kicker;
  lightboxTitle.textContent = info.title;
  lightboxText.textContent = info.text;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
};

const openProjectGallery = (projectId) => {
  if (!lightbox || !lightboxImage || !lightboxGallery || !lightboxKicker || !lightboxTitle || !lightboxText) return;
  const project = projectGalleries[projectId];
  if (!project) return;

  lightboxImage.removeAttribute("src");
  lightboxImage.alt = "";
  clearProjectCarousel();
  lightboxBgVideo?.remove();
  lightboxBgVideo = null;
  lightbox.classList.toggle("is-curse", projectId === "curse");
  if (project.backgroundVideo) {
    lightboxBgVideo = document.createElement("video");
    lightboxBgVideo.className = "lightbox-bg-video";
    lightboxBgVideo.src = project.backgroundVideo;
    lightboxBgVideo.autoplay = true;
    lightboxBgVideo.muted = true;
    lightboxBgVideo.loop = true;
    lightboxBgVideo.playsInline = true;
    lightbox.prepend(lightboxBgVideo);
  }
  const carousels = [
    ...(project.carousels ?? []),
    ...(project.carousel ? [project.carousel] : []),
  ];
  const galleryItems = [
    ...carousels.map((carousel) => createProjectCarousel(carousel)),
    ...project.media.map((item, index) => {
      if (item.type === "video") {
        const wrapper = document.createElement("div");
        wrapper.className = "gallery-video";
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        video.title = `${project.title} video ${index + 1}`;
        const fullscreenButton = document.createElement("button");
        fullscreenButton.className = "video-fullscreen";
        fullscreenButton.type = "button";
        fullscreenButton.textContent = "Fullscreen";
        const label = document.createElement("span");
        label.textContent = "Click Fullscreen to play large";
        const enterFullscreen = (event) => {
          event.stopPropagation();
          playVideoFullscreen(video);
        };
        video.addEventListener("dblclick", enterFullscreen);
        fullscreenButton.addEventListener("click", enterFullscreen);
        wrapper.append(video, fullscreenButton, label);
        return wrapper;
      }
      const image = document.createElement("img");
      image.src = item.src;
      image.alt = `${project.title} image ${index + 1}`;
      image.loading = "lazy";
      return image;
    }),
  ];

  lightboxGallery.replaceChildren(...galleryItems);

  const totalFiles = project.media.length + carousels.reduce((count, carousel) => count + carousel.media.length, 0);
  lightboxKicker.textContent = `${project.kicker} / ${totalFiles} files`;
  lightboxTitle.textContent = project.title;
  lightboxText.textContent = project.text;
  lightbox.classList.add("is-project", "is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.classList.remove("is-project");
  lightbox.classList.remove("is-curse");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  clearProjectCarousel();
  lightboxGallery?.replaceChildren();
  lightboxBgVideo?.remove();
  lightboxBgVideo = null;
};

document.querySelectorAll(".work-card img").forEach((image) => {
  image.setAttribute("tabindex", "0");
  image.addEventListener("click", () => openLightbox(image));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(image);
    }
  });
});

document.querySelectorAll(".case-card[data-project]").forEach((card) => {
  card.addEventListener("click", () => openProjectGallery(card.dataset.project));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectGallery(card.dataset.project);
    }
  });
});

document.querySelectorAll(".object[data-project]").forEach((object) => {
  object.setAttribute("tabindex", "0");
  object.addEventListener("click", () => openProjectGallery(object.dataset.project));
  object.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectGallery(object.dataset.project);
    }
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});
