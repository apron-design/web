import { Documents } from '@/layouts/Documents';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { readFileSync } from 'fs';
import { join } from 'path';

const componentLinks = [
  ['头像 ApronAvatar', 'avatar'], ['徽标 ApronBadge', 'badge'],
  ['卡片 ApronCard', 'card'], ['折叠面板 ApronCollapse', 'collapse'],
  ['空状态 ApronEmpty', 'empty'], ['图片 ApronImage', 'image'],
  ['气泡 ApronPopover', 'popover'], ['标签页 ApronTabs', 'tabs'],
  ['标签 ApronTag', 'tag'], ['时间线 ApronTimeline', 'timeline'],
  ['工具提示 ApronTooltip', 'tooltip'], ['评分 ApronRate', 'rate'],
  ['条码 ApronBarcode', 'barcode'], ['表单 ApronForm', 'form'],
  ['级联选择 ApronCascader', 'cascader'], ['复选框 ApronCheckbox', 'checkbox'],
  ['日历 ApronCalendar', 'calendar'], ['日期选择 ApronDatePicker', 'date-picker'],
  ['输入框 ApronInput', 'input'], ['验证码 ApronInputOtp', 'input-otp'],
  ['单选 ApronRadio', 'radio'], ['选择器 ApronSelect', 'select'],
  ['开关 ApronSwitch', 'switch'], ['文本域 ApronTextarea', 'textarea'],
  ['警告 ApronAlert', 'alert'], ['抽屉 ApronDrawer', 'drawer'],
  ['消息 ApronMessage', 'message'], ['模态框 ApronModal', 'modal'],
  ['气泡确认 ApronPopconfirm', 'popconfirm'], ['加载 ApronSpin', 'spin'],
  ['骨架屏 ApronSkeleton', 'skeleton'], ['步骤 ApronSteps', 'steps'],
  ['视频 ApronVideo', 'video'], ['音频 ApronAudio', 'audio'],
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
    { label: '按钮 ApronButton', href: '/flutter/button' },
    { label: '链接 ApronLink', href: '/flutter/link' },
  ] },
  { title: '布局', items: [
    { label: '分割线 ApronDivider', href: '/flutter/divider' },
    { label: '栅格 ApronGrid', href: '/flutter/grid' },
    { label: '间距 ApronSpace', href: '/flutter/space' },
  ] },
  { title: '数据展示', items: makeItems(['avatar', 'badge', 'card', 'collapse', 'empty', 'image', 'popover', 'tabs', 'tag', 'timeline', 'tooltip', 'rate', 'barcode']) },
  { title: '表单', items: makeItems(['form', 'cascader', 'checkbox', 'calendar', 'date-picker', 'input', 'input-otp', 'radio', 'select', 'switch', 'textarea']) },
  { title: '反馈与导航', items: makeItems(['alert', 'drawer', 'message', 'modal', 'popconfirm', 'spin', 'skeleton', 'steps']) },
  { title: '媒体', items: makeItems(['video', 'audio']) },
];

export default async function FlutterPage(props: { params: Promise<{ alias: string }> }) {
  const { alias } = await props.params;
  const filePath = join(process.cwd(), 'docs', 'flutter', `${alias}.md`);
  const content = readFileSync(filePath, 'utf-8');

  return <Documents navigation={navigation}><MarkdownRenderer content={content} /></Documents>;
}
