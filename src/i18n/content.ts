import type { SiteLocale } from './config';
import { personalContent } from '../content/personal';

export interface SiteContent {
  layout: {
    skipLink: string;
    socialImageAlt: string;
  };
  navigation: {
    menu: string;
    closeMenu: string;
    primaryLabel: string;
    home: string;
    about: string;
    photography: string;
    languageSwitchAria: string;
  };
  welcome: {
    kicker: string;
    hello: string;
    nameLead: string;
    name: string;
    subtitle: string;
    scroll: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: readonly [string, string];
    contact: string;
    email: string;
    avatarAlt: string;
    scroll: string;
  };
  footer: {
    buildLabel: string;
    commitTitle: string;
  };
  notFound: {
    title: string;
    description: string;
    kicker: string;
    heading: string;
    body: string;
    homeLink: string;
  };
}

export const localizedContent = {
  'zh-CN': {
    layout: {
      skipLink: '跳到主要内容',
      socialImageAlt: '个人主页分享图：Jacky 的插画头像与标语“日常，值得多看一眼。”',
    },
    navigation: {
      menu: '菜单',
      closeMenu: '关闭菜单',
      primaryLabel: '主要导航',
      home: '首页',
      about: '关于',
      photography: '相片',
      languageSwitchAria: '切换到英文版本',
    },
    welcome: {
      kicker: '欢迎',
      hello: '你好，',
      nameLead: '我是',
      ...personalContent['zh-CN'].welcome,
      scroll: '了解我',
    },
    about: {
      eyebrow: '关于',
      title: '关于我',
      ...personalContent['zh-CN'].about,
      contact: '联系方式',
      email: '邮件',
      scroll: '看看我的相片',
    },
    footer: {
      buildLabel: '构建于',
      commitTitle: '查看提交',
    },
    notFound: {
      title: '页面不存在 | Jackywhq',
      description: '你访问的页面不存在或已经移动。',
      kicker: '404 / 页面不存在',
      heading: '这里什么也没有。',
      body: '你访问的页面不存在或已经移动。回到首页，看看别的吧。',
      homeLink: '返回首页',
    },
  },
  en: {
    layout: {
      skipLink: 'Skip to content',
      socialImageAlt: 'personal website preview: illustrated portrait of Jacky with the tagline “A closer look at the everyday.”',
    },
    navigation: {
      menu: 'Menu',
      closeMenu: 'Close menu',
      primaryLabel: 'Primary navigation',
      home: 'Home',
      about: 'About',
      photography: 'Photography',
      languageSwitchAria: 'Switch to the Chinese version',
    },
    welcome: {
      kicker: 'Welcome',
      hello: 'Hello,',
      nameLead: 'I’m',
      ...personalContent.en.welcome,
      scroll: 'More about me',
    },
    about: {
      eyebrow: 'About',
      title: 'About me',
      ...personalContent.en.about,
      contact: 'Contact',
      email: 'Email',
      scroll: 'See my photographs',
    },
    footer: {
      buildLabel: 'Built on',
      commitTitle: 'View commit',
    },
    notFound: {
      title: 'Page not found | Jackywhq',
      description: 'The page you are looking for does not exist or has moved.',
      kicker: '404 / Not found',
      heading: 'Nothing to see here.',
      body: 'The page you are looking for does not exist or has moved. Head back home and take a look around.',
      homeLink: 'Back to home',
    },
  },
} as const satisfies Record<SiteLocale, SiteContent>;
