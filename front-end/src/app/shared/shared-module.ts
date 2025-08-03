import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sidebar } from './sidebar/sidebar';
import { Header } from './header/header';
import { SocialLinks } from './ui/social-links/social-links';
import { LanguageSwitcher } from './ui/language-switcher/language-switcher';
import { SiteSwitcher } from './ui/site-switcher/site-switcher';



@NgModule({
  declarations: [
    Sidebar,
    Header,
    SocialLinks,
    LanguageSwitcher,
    SiteSwitcher
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
