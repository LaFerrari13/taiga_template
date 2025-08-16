import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lucideLogIn, lucideMoonStar, lucideStar } from '@ng-icons/lucide';
import { HlmBadgeDirective } from '@spartan-ng/ui-badge-helm';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { HlmIconComponent, provideIcons } from '@spartan-ng/ui-icon-helm';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HlmButtonDirective,
    RouterLink,
    HlmBadgeDirective,
    HlmIconComponent,
    TranslateModule,
  ],
  providers: [provideIcons({ lucideStar, lucideLogIn, lucideMoonStar })],
  host: {
    class: 'block p-4 pb-12 pt-6 sm:pb-24 sm:pt-12',
  },
  template: `



<section
  class="relative overflow-hidden bg-gradient-to-b from-background to-muted py-16 md:py-24 lg:py-32"
>
  <div class="app-container max-w-[64rem] text-center">
    <!-- Badge -->
    <div
      class="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary shadow-sm"
    >
      <a
        target="_blank"
        href="https://github.com/LaFerrari13/taiga_template"
        class="flex items-center gap-2 hover:underline"
      >
        {{ 'home.badge' | translate }}
        <hlm-icon class="h-4 w-4" name="lucideMoonStar" />
      </a>
    </div>

    <!-- Title -->
    <h1
      class="mt-6 font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
    >
      {{ 'home.title' | translate }}
    </h1>

    <!-- Description -->
    <p class="mt-4 text-lg text-muted-foreground max-w-[42rem] mx-auto">
      {{ 'home.description' | translate }}
    </p>

    <!-- CTA Buttons -->
    <div
      class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
    >
      <a hlmBtn size="lg" routerLink="/login" class="w-full sm:w-auto">
        {{ 'home.login' | translate }}
        <hlm-icon class="ml-2 h-4 w-4" name="lucideLogIn" />
      </a>
      <a
        hlmBtn
        size="lg"
        variant="outline"
        target="_blank"
        rel="noreferrer"
        href="https://github.com/LaFerrari13/taiga_template"
        class="w-full sm:w-auto"
      >
        {{ 'home.starOnGithub' | translate }}
        <hlm-icon class="ml-2 h-4 w-4" name="lucideStar" />
      </a>
    </div>
  </div>
</section>

  `,
})
export class HomeComponent {}
