// app/theme/themeConfig.ts
import type { ThemeConfig } from 'antd';
import { theme } from 'antd';

// Palet warna
const palette = {
  bgBase:       '#141414',   // background paling dasar
  bgContainer:  '#1f1f1f',   // background card, table, input
  bgElevated:   '#262626',   // background modal, dropdown, tooltip
  bgHover:      '#2d2d2d',   // hover state
  primary:      '#1668dc',   // biru aksen utama
  primaryHover: '#4096ff',   // biru lebih terang saat hover
  textBase:     '#ffffffd9', // teks utama
  textSecond:   '#ffffffa6', // teks sekunder
  textDisabled: '#ffffff40', // teks disabled / label group
  border:       '#ffffff15', // garis border
  success:      '#49aa19',
  warning:      '#d89614',
  error:        '#a61d24',
};

const themeConfig: ThemeConfig = {
  algorithm: theme.darkAlgorithm,

  token: {
    // Warna utama
    colorPrimary:           palette.primary,
    colorSuccess:           palette.success,
    colorWarning:           palette.warning,
    colorError:             palette.error,

    // Background
    colorBgBase:            palette.bgBase,
    colorBgContainer:       palette.bgContainer,
    colorBgElevated:        palette.bgElevated,
    colorBgLayout:          palette.bgBase,
    colorBgSpotlight:       palette.bgElevated,

    // Teks
    colorText:              palette.textBase,
    colorTextSecondary:     palette.textSecond,
    colorTextDisabled:      palette.textDisabled,
    colorTextPlaceholder:   palette.textDisabled,

    // Border
    colorBorder:            palette.border,
    colorBorderSecondary:   palette.border,

    // Misc
    borderRadius:           6,
    wireframe:              false,
  },

  components: {
    // ─── Layout ───────────────────────────────
    Layout: {
      siderBg:              palette.bgBase,
      headerBg:             palette.bgContainer,
      bodyBg:               palette.bgBase,
      triggerBg:            palette.bgElevated,
    },

    // ─── Menu ─────────────────────────────────
    Menu: {
      darkItemBg:           palette.bgBase,
      darkSubMenuItemBg:    palette.bgContainer,
      darkItemSelectedBg:   palette.primary,
      darkItemColor:        palette.textSecond,
      darkItemSelectedColor:'#ffffff',
      darkGroupTitleColor:  palette.textDisabled,
      darkItemHoverBg:      palette.bgHover,
      darkItemHoverColor:   palette.textBase,
    },

    // ─── Button ───────────────────────────────
    Button: {
      defaultBg:            palette.bgElevated,
      defaultBorderColor:   palette.border,
      defaultColor:         palette.textBase,
    },

    // ─── Table ────────────────────────────────
    Table: {
      headerBg:             palette.bgElevated,
      headerColor:          palette.textBase,
      rowHoverBg:           palette.bgHover,
      borderColor:          palette.border,
      footerBg:             palette.bgElevated,
    },

    // ─── Input / Select / DatePicker ──────────
    Input: {
      colorBgContainer:     palette.bgElevated,
      activeBorderColor:    palette.primary,
      hoverBorderColor:     palette.primaryHover,
    },
    Select: {
      optionSelectedBg:     palette.bgHover,
      colorBgContainer:     palette.bgElevated,
    },
    DatePicker: {
      colorBgContainer:     palette.bgElevated,
    },

    // ─── Card ─────────────────────────────────
    Card: {
      colorBgContainer:     palette.bgContainer,
      colorBorderSecondary: palette.border,
    },

    // ─── Modal ────────────────────────────────
    Modal: {
      contentBg:            palette.bgElevated,
      headerBg:             palette.bgElevated,
      footerBg:             palette.bgElevated,
    },

    // ─── Drawer ───────────────────────────────
    Drawer: {
      colorBgContainer:     palette.bgElevated,
    },

    // ─── Dropdown ─────────────────────────────
    Dropdown: {
      colorBgContainer:     palette.bgElevated,
    },

    // ─── Tabs ─────────────────────────────────
    Tabs: {
      inkBarColor:          palette.primary,
      itemSelectedColor:    palette.primary,
      itemHoverColor:       palette.primaryHover,
    },

    // ─── Badge & Tag ──────────────────────────
    Badge: {
      colorBgContainer:     palette.bgContainer,
    },
    Tag: {
      defaultBg:            palette.bgElevated,
      defaultColor:         palette.textSecond,
    },

    // ─── Tooltip & Popover ────────────────────
    Tooltip: {
      colorBgSpotlight:     palette.bgElevated,
    },

    // ─── Notification & Message ───────────────
    Notification: {
      colorBgContainer:     palette.bgElevated,
    },

    // ─── Breadcrumb ───────────────────────────
    Breadcrumb: {
      itemColor:            palette.textSecond,
      lastItemColor:        palette.textBase,
      separatorColor:       palette.textDisabled,
      linkColor:            palette.primary,
    },

    // ─── Statistic ────────────────────────────
    Statistic: {
      titleFontSize:        13,
      contentFontSize:      24,
    },
  },
};

export default themeConfig;