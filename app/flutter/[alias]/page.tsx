import { Documents } from '@/layouts/Documents';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { readFileSync } from 'fs';
import { join } from 'path';

const componentLinks = [
  ['头像 Avatar', 'avatar'], ['徽标 Badge', 'badge'],
  ['卡片 Card', 'card'], ['折叠面板 Collapse', 'collapse'],
  ['空状态 Empty', 'empty'], ['图片 Image', 'image'],
  ['气泡 Popover', 'popover'], ['标签页 Tabs', 'tabs'],
  ['标签 Tag', 'tag'], ['时间线 Timeline', 'timeline'],
  ['工具提示 Tooltip', 'tooltip'], ['评分 Rate', 'rate'],
  ['条码 Barcode', 'barcode'], ['表单 Form', 'form'],
  ['单元格 Cell', 'cell'],
  ['级联选择 Cascader', 'cascader'], ['复选框 Checkbox', 'checkbox'],
  ['日历 Calendar', 'calendar'], ['日期选择 DatePicker', 'date-picker'],
  ['输入框 Input', 'input'], ['验证码 InputOtp', 'input-otp'],
  ['单选 Radio', 'radio'], ['选择器 Select', 'select'],
  ['开关 Switch', 'switch'],
  ['警告 Alert', 'alert'], ['抽屉 Drawer', 'drawer'],
  ['气泡确认 Popconfirm', 'popconfirm'], ['加载 Spin', 'spin'],
  ['骨架屏 Skeleton', 'skeleton'], ['步骤 Steps', 'steps'],
  ['下拉刷新 PullDownRefresh', 'pull-down-refresh'],
  ['操作菜单 ActionSheet', 'action-sheet'],
  ['点击波纹 Ripple', 'ripple'], ['底部导航 Dock', 'dock'],
  ['视频 Video', 'video'], ['音频 Audio', 'audio'],
] as const;

export function generateStaticParams() {
  return [
    'getting-started', 'theme', 'button', 'link', 'divider', 'grid', 'space',
    'data-display', 'forms', 'feedback', 'media',
    ...componentLinks.map(([, slug]) => slug),
  ].map((alias) => ({ alias }));
}

const makeItems = (slugs: string[]) => componentLinks
  .filter(([, slug]) => slugs.includes(slug))
  .map(([label, slug]) => ({ label, href: `/flutter/${slug}` }));

const navigation = [
  { title: '', items: [
    { label: '开始使用', href: '/flutter/getting-started' },
    { label: '主题', href: '/flutter/theme' },
  ] },
  { title: '通用', items: [
    { label: '按钮 Button', href: '/flutter/button' },
    { label: '链接 Link', href: '/flutter/link' },
  ] },
  { title: '布局', items: [
    { label: '分割线 Divider', href: '/flutter/divider' },
    { label: '栅格 Grid', href: '/flutter/grid' },
    { label: '间距 Space', href: '/flutter/space' },
  ] },
  { title: '数据展示', items: makeItems(['avatar', 'badge', 'card', 'cell', 'collapse', 'empty', 'image', 'popover', 'tabs', 'tag', 'timeline', 'tooltip', 'rate', 'barcode']) },
  { title: '表单', items: makeItems(['form', 'cascader', 'checkbox', 'calendar', 'date-picker', 'input', 'input-otp', 'radio', 'select', 'switch']) },
  { title: '反馈与导航', items: makeItems(['alert', 'drawer', 'popconfirm', 'spin', 'skeleton', 'steps', 'pull-down-refresh', 'action-sheet', 'ripple', 'dock']) },
  { title: '媒体', items: makeItems(['video', 'audio']) },
];

export default async function FlutterPage(props: { params: Promise<{ alias: string }> }) {
  const { alias } = await props.params;
  const filePath = join(process.cwd(), 'docs', 'flutter', `${alias}.md`);
  const content = readFileSync(filePath, 'utf-8');

  return <Documents navigation={navigation}><MarkdownRenderer content={content} /></Documents>;
}
