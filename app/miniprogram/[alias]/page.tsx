import { Documents } from '@/layouts/Documents';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { readFileSync } from 'fs';
import { join } from 'path';

const components = [
  ['操作菜单 ActionSheet', 'action-sheet'], ['警告提示 Alert', 'alert'],
  ['头像 Avatar', 'avatar'], ['头像组 AvatarGroup', 'avatar-group'], ['徽标 Badge', 'badge'],
  ['条形码 Barcode', 'barcode'], ['二维码 QRCode', 'qrcode'], ['按钮 Button', 'button'],
  ['日历 Calendar', 'calendar'], ['卡片 Card', 'card'], ['卡片头部 CardHeader', 'card-header'],
  ['卡片内容 CardBody', 'card-body'], ['卡片底部 CardFooter', 'card-footer'],
  ['级联选择 Cascader', 'cascader'], ['单元格 Cell', 'cell'], ['复选框 Checkbox', 'checkbox'],
  ['复选框组 CheckboxGroup', 'checkbox-group'], ['折叠面板 Collapse', 'collapse'],
  ['折叠项 CollapseItem', 'collapse-item'], ['日期选择 DatePicker', 'date-picker'],
  ['分割线 Divider', 'divider'], ['底部导航 Dock', 'dock'], ['抽屉 Drawer', 'drawer'],
  ['空状态 Empty', 'empty'], ['表单 Form', 'form'], ['表单项 FormItem', 'form-item'],
  ['图片 Image', 'image'], ['输入框 Input', 'input'], ['验证码输入 InputOtp', 'input-otp'],
  ['链接 Link', 'link'], ['消息提示 Message', 'message'], ['模态框 Modal', 'modal'],
  ['分页 Pagination', 'pagination'], ['气泡确认 Popconfirm', 'popconfirm'],
  ['气泡 Popover', 'popover'], ['下拉刷新 PullDownRefresh', 'pull-down-refresh'],
  ['单选框 Radio', 'radio'], ['单选框组 RadioGroup', 'radio-group'], ['评分 Rate', 'rate'],
  ['响应式模态框 ResponsiveModal', 'responsive-modal'], ['栅格行 Row', 'row'],
  ['栅格列 Col', 'col'], ['选择器 Select', 'select'], ['骨架屏 Skeleton', 'skeleton'],
  ['间距 Space', 'space'], ['加载中 Spin', 'spin'], ['步骤条 Steps', 'steps'],
  ['开关 Switch', 'switch'], ['标签页 Tabs', 'tabs'], ['标签列表 TabList', 'tab-list'],
  ['标签 Tab', 'tab'], ['标签面板 TabPanel', 'tab-panel'], ['标签 Tag', 'tag'],
  ['多行输入 Textarea', 'textarea'], ['时间线 Timeline', 'timeline'],
  ['时间线项 TimelineItem', 'timeline-item'], ['轻提示 Toast', 'toast'], ['工具提示 Tooltip', 'tooltip'],
] as const;

const groups = [
  { title: '', slugs: ['getting-started'] },
  { title: '通用', slugs: ['button', 'link'] },
  { title: '布局', slugs: ['row', 'col', 'space', 'divider'] },
  { title: '数据展示', slugs: ['avatar', 'avatar-group', 'badge', 'barcode', 'qrcode', 'card', 'card-header', 'card-body', 'card-footer', 'empty', 'image', 'pagination', 'rate', 'tabs', 'tab-list', 'tab', 'tab-panel', 'tag', 'timeline', 'timeline-item', 'tooltip'] },
  { title: '表单', slugs: ['calendar', 'cascader', 'checkbox', 'checkbox-group', 'date-picker', 'form', 'form-item', 'input', 'input-otp', 'radio', 'radio-group', 'select', 'switch', 'textarea'] },
  { title: '反馈与导航', slugs: ['action-sheet', 'alert', 'collapse', 'collapse-item', 'dock', 'drawer', 'message', 'modal', 'popconfirm', 'popover', 'pull-down-refresh', 'responsive-modal', 'skeleton', 'spin', 'steps', 'toast'] },
];

const navigation = groups.map((group) => ({
  title: group.title,
  items: group.slugs.map((slug) => {
    const component = components.find(([, componentSlug]) => componentSlug === slug);
    return {
      label: component?.[0] ?? '开始使用',
      href: `/miniprogram/${slug}`,
    };
  }),
}));

export function generateStaticParams() {
  return ['getting-started', ...components.map(([, slug]) => slug)].map((alias) => ({ alias }));
}

export default async function MiniprogramDocsPage(props: { params: Promise<{ alias: string }> }) {
  const { alias } = await props.params;
  const content = readFileSync(join(process.cwd(), 'docs', 'miniprogram', `${alias}.md`), 'utf-8');
  return <Documents navigation={navigation}><MarkdownRenderer content={content} /></Documents>;
}
