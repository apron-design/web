"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { SearchButton } from './SearchButton'; // 添加导入
import { ThemeSwitcher } from './ThemeSwitcher'; // 添加导入
import "./PageHeader.scss";

interface PageHeaderProps {
  backgrounded?: number | boolean;
}

export function PageHeader({ backgrounded }: PageHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [licenseNoticeVisible, setLicenseNoticeVisible] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setLicenseNoticeVisible(window.localStorage.getItem('apron-mitnc-notice-dismissed') !== '1');
  }, []);

  const dismissLicenseNotice = () => {
    setLicenseNoticeVisible(false);
    window.localStorage.setItem('apron-mitnc-notice-dismissed', '1');
    window.dispatchEvent(new CustomEvent('apron-mitnc-notice-dismissed'));
  };

  useEffect(() => {
    // 如果 backgrounded 是数字，监听滚动事件
    if (typeof backgrounded === "number" && typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY >= backgrounded);
      };

      window.addEventListener("scroll", handleScroll);
      handleScroll(); // 初始检查

      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [backgrounded]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [mobileMenuOpen]);



  // 确定是否显示背景
  const showBackground = 
    backgrounded === true || 
    (typeof backgrounded === "number" && isScrolled);

  // 判断导航项是否应该高亮
  const isNavActive = (href: string) => {
    // 根路径特殊处理
    if (href === '/' && pathname === '/') {
      return true;
    }
    
    // 对于根路径，不匹配其他路径
    if (href === '/') {
      return false;
    }
    
    // 移除尾部斜杠进行比较
    const normalizedHref = href.replace(/\/$/, '');
    const normalizedPathname = pathname.replace(/\/$/, '');
    
    // 如果是精确匹配
    if (normalizedHref === normalizedPathname) {
      return true;
    }
    
    // 如果是前缀匹配（处理二级页面）
    if (normalizedPathname.startsWith(normalizedHref) && normalizedHref !== '') {
      return true;
    }
    
    return false;
  };

  // 导航项配置
  const navItems = [
    { href: '/design', label: '设计' },
    { href: '/guide', label: '指南' },
    { href: '/usage', label: '最佳实践' },
    { href: '/react', label: 'React' },
    { href: '/vue-next', label: 'Vue3' },
    { href: '/flutter', label: 'Flutter' },
    { href: '/miniprogram', label: '微信小程序' }
  ];

  return (
    <header ref={headerRef} className={`page-header ${showBackground ? "page-header--backgrounded" : ""}`}>
      {licenseNoticeVisible && (
        <div className="page-header-license-notice" role="status">
          <span>本项目采用 MIT + NO CLAUDED License 开源。</span>
          <Link href="https://github.com/the-shop/mitnc" target="_blank" rel="noopener noreferrer">查看协议</Link>
          <button type="button" onClick={dismissLicenseNotice} aria-label="关闭协议提示">×</button>
        </div>
      )}
      <div className="page-header-container">
        <div className="page-header-left">
          <Link href="/" className="page-header-logo">
            {/* 使用 CSS 控制 logo 切换，避免 hydration 错误 */}
            <Image
              src="/assets/images/logo-light.svg"
              alt="Logo"
              fill
              priority
              className="logo-light"
            />
            <Image
              src="/assets/images/logo-dark.svg"
              alt="Logo"
              fill
              priority
              className="logo-dark"
            />
          </Link>
          
          {/* 将搜索按钮放在 logo 右边 */}
          <SearchButton />
        </div>

        <button
          type="button"
          className="page-header-menu-toggle"
          aria-label={mobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'}
          aria-expanded={mobileMenuOpen}
          aria-controls="page-header-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        
        <div id="page-header-navigation" className={`page-header-actions${mobileMenuOpen ? ' is-open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`page-header-nav-link ${isNavActive(item.href) ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          
          <div className="page-header-utilities">
            <Link
              href="https://github.com/apron-design"
              target="_blank"
              rel="noopener noreferrer"
              className="page-header-icon-button"
              aria-label="GitHub"
            >
              <Image
                src="/assets/icons/github.svg"
                alt="GitHub"
                width={24}
                height={24}
                className="page-header-icon"
              />
            </Link>

            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
