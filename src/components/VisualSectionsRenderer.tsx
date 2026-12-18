import { type DragEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  ExternalLink,
  GripVertical,
  Plus,
  Trash2,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type {
  CmsTargetPage,
  CmsVisualSection,
  CmsWidget,
  CmsWidgetType,
} from '../types/cms';

export interface VisualBuilderCanvasControls {
  sections: CmsVisualSection[];
  selectedSectionId: string | null;
  selectedWidgetId: string | null;
  onSelectSection: (sectionId: string) => void;
  onSelectWidget: (sectionId: string, widgetId: string) => void;
  onMoveSection: (sectionId: string, dir: -1 | 1) => void;
  onDuplicateSection: (sectionId: string) => void;
  onDeleteSection: (sectionId: string) => void;
  onMoveWidget: (sectionId: string, widgetId: string, dir: -1 | 1) => void;
  onDuplicateWidget: (sectionId: string, widgetId: string) => void;
  onDeleteWidget: (sectionId: string, widgetId: string) => void;
  onDropNewWidget: (sectionId: string, widgetType: CmsWidgetType, targetIndex?: number) => void;
  onMoveWidgetAcross: (
    fromSectionId: string,
    widgetId: string,
    toSectionId: string,
    targetIndex?: number
  ) => void;
}

interface VisualSectionsRendererProps {
  page: CmsTargetPage;
  lang: 'en' | 'hi';
  builderControls?: VisualBuilderCanvasControls;
}

function getEmbedVideoUrl(rawUrl: string): { kind: 'iframe' | 'mp4'; src: string } | null {
  const url = rawUrl.trim();
  if (!url) return null;
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: 'mp4', src: url };
  }
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return { kind: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }
  if (url.includes('facebook.com')) {
    return {
      kind: 'iframe',
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`,
    };
  }
  return { kind: 'iframe', src: url };
}

function WidgetView({
  widget,
  lang,
  sectionTextColor,
  isBuilder,
}: {
  widget: CmsWidget;
  lang: 'en' | 'hi';
  sectionTextColor: string;
  isBuilder: boolean;
}) {
  const style = widget.style || {};
  const alignClass =
    style.align === 'center'
      ? 'text-center items-center'
      : style.align === 'right'
        ? 'text-right items-end'
        : 'text-left items-start';

  const radiusClass =
    style.borderRadius === 'none'
      ? 'rounded-none'
      : style.borderRadius === 'xl'
        ? 'rounded-xl'
        : 'rounded-md';

  const paddingClass =
    style.padding === 'md' ? 'p-5' : style.padding === 'sm' ? 'p-3' : '';

  const textColor = style.textColor || sectionTextColor || '#18181B';
  const bgColor =
    style.backgroundColor && style.backgroundColor !== 'transparent'
      ? style.backgroundColor
      : undefined;

  const pick = (hi?: string, en?: string) =>
    lang === 'hi' ? hi || en || '' : en || hi || '';

  if (widget.type === 'heading') {
    const sizeClass =
      style.fontSize === 'xl'
        ? 'text-3xl sm:text-4xl'
        : style.fontSize === 'lg'
          ? 'text-2xl sm:text-3xl'
          : style.fontSize === 'sm'
            ? 'text-lg sm:text-xl'
            : 'text-xl sm:text-2xl';
    const kicker = pick(widget.kickerHi, widget.kickerEn);
    const headingText = pick(widget.textHi, widget.textEn) || 'Heading Text';
    const Tag = widget.headingLevel === 'h3' ? 'h3' : 'h2';

    return (
      <div
        className={`flex flex-col ${alignClass} ${paddingClass} ${radiusClass}`}
        style={{ backgroundColor: bgColor }}
      >
        {kicker && (
          <p className="text-xs font-bold tracking-wider uppercase text-[#E65100] mb-1">
            {kicker}
          </p>
        )}
        <Tag
          className={`${sizeClass} font-extrabold tracking-tight leading-snug ${
            lang === 'hi' ? 'font-devanagari' : ''
          }`}
          style={{ color: style.textColor || (sectionTextColor === '#FFFFFF' ? '#FFFFFF' : '#1A237E') }}
        >
          {headingText}
        </Tag>
      </div>
    );
  }

  if (widget.type === 'text') {
    const sizeClass =
      style.fontSize === 'xl'
        ? 'text-lg'
        : style.fontSize === 'lg'
          ? 'text-base sm:text-lg'
          : style.fontSize === 'sm'
            ? 'text-xs sm:text-sm'
            : 'text-sm sm:text-base';
    return (
      <div
        className={`${alignClass} ${paddingClass} ${radiusClass} ${sizeClass} leading-relaxed whitespace-pre-line`}
        style={{ color: textColor, backgroundColor: bgColor }}
      >
        {pick(widget.textHi, widget.textEn) || 'Add your paragraph text here...'}
      </div>
    );
  }

  if (widget.type === 'image') {
    const aspectClass =
      widget.imageAspect === '16/9'
        ? 'aspect-video object-cover'
        : widget.imageAspect === '4/3'
          ? 'aspect-[4/3] object-cover'
          : widget.imageAspect === 'square'
            ? 'aspect-square object-cover'
            : 'w-full h-auto object-cover';
    return (
      <div className={`w-full overflow-hidden ${radiusClass} ${paddingClass}`} style={{ backgroundColor: bgColor }}>
        {widget.imageUrl ? (
          <img
            src={widget.imageUrl}
            alt={pick(widget.altHi, widget.altEn) || 'Foundation image'}
            className={`w-full ${aspectClass} ${radiusClass} border border-black/10`}
          />
        ) : (
          <div className="w-full h-44 bg-stone-100 border border-dashed border-stone-300 rounded-md flex items-center justify-center text-xs text-stone-500">
            Select or upload an image from the left panel
          </div>
        )}
      </div>
    );
  }

  if (widget.type === 'video') {
    const parsed = widget.videoUrl ? getEmbedVideoUrl(widget.videoUrl) : null;
    return (
      <div className={`w-full ${paddingClass} ${radiusClass}`} style={{ backgroundColor: bgColor }}>
        {parsed ? (
          parsed.kind === 'mp4' ? (
            <video
              src={parsed.src}
              controls
              playsInline
              className={`w-full aspect-video bg-black ${radiusClass}`}
            />
          ) : (
            <iframe
              src={parsed.src}
              title={pick(widget.titleHi, widget.titleEn) || 'Video'}
              className={`w-full aspect-video border-0 ${radiusClass}`}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          )
        ) : (
          <div className="w-full aspect-video bg-stone-900/90 text-stone-300 rounded-md flex items-center justify-center text-xs p-4 text-center">
            Paste a YouTube, Facebook Reel, or MP4 video URL in the left panel
          </div>
        )}
      </div>
    );
  }

  if (widget.type === 'button') {
    const label = pick(widget.buttonLabelHi, widget.buttonLabelEn) || 'Click Here';
    const url = widget.buttonUrl || '#';
    const isExt = /^https?:\/\//i.test(url);
    const btnStyleClass =
      widget.buttonVariant === 'navy'
        ? 'bg-[#1A237E] hover:bg-[#111859] text-white'
        : widget.buttonVariant === 'outline'
          ? 'bg-white border-2 border-[#1A237E] text-[#1A237E] hover:bg-[#1A237E]/5'
          : 'bg-[#E65100] hover:bg-[#BF360C] text-white';

    return (
      <div className={`flex flex-col ${alignClass} ${paddingClass}`}>
        <a
          href={isBuilder ? undefined : url}
          onClick={isBuilder ? (e) => e.preventDefault() : undefined}
          target={!isBuilder && isExt ? '_blank' : undefined}
          rel={!isBuilder && isExt ? 'noopener noreferrer' : undefined}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold ${radiusClass} transition-colors shadow-xs ${btnStyleClass}`}
        >
          <span>{label}</span>
          {isExt && <ExternalLink className="w-4 h-4" aria-hidden="true" />}
        </a>
      </div>
    );
  }

  if (widget.type === 'card') {
    const title = pick(widget.titleHi, widget.titleEn) || 'Card Title';
    const body = pick(widget.bodyHi, widget.bodyEn) || 'Card description goes here.';
    const badge = pick(widget.badgeHi, widget.badgeEn);
    const cta = pick(widget.buttonLabelHi, widget.buttonLabelEn);
    const isExt = widget.buttonUrl ? /^https?:\/\//i.test(widget.buttonUrl) : false;

    return (
      <article
        className={`h-full border border-stone-200 overflow-hidden shadow-xs flex flex-col justify-between ${radiusClass}`}
        style={{ backgroundColor: bgColor || '#FFFFFF' }}
      >
        <div>
          {widget.imageUrl && (
            <img
              src={widget.imageUrl}
              alt={title}
              className="w-full h-44 object-cover border-b border-stone-200"
            />
          )}
          <div className="p-5">
            {badge && (
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#E65100] mb-1">
                {badge}
              </span>
            )}
            <h3
              className="text-lg font-bold leading-snug"
              style={{ color: style.textColor || '#1A237E' }}
            >
              {title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed whitespace-pre-line">
              {body}
            </p>
          </div>
        </div>
        {cta && widget.buttonUrl && (
          <div className="px-5 pb-5">
            <a
              href={isBuilder ? undefined : widget.buttonUrl}
              onClick={isBuilder ? (e) => e.preventDefault() : undefined}
              target={!isBuilder && isExt ? '_blank' : undefined}
              rel={!isBuilder && isExt ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md"
            >
              <span>{cta}</span>
              {isExt && <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />}
            </a>
          </div>
        )}
      </article>
    );
  }

  // spacer / divider
  return (
    <div
      className="w-full flex items-center justify-center"
      style={{ height: `${widget.heightPx || 32}px` }}
    >
      {widget.showDivider && <hr className="w-full border-stone-300/80" />}
    </div>
  );
}

export function VisualSectionsRenderer({
  page,
  lang,
  builderControls,
}: VisualSectionsRendererProps) {
  const { getVisualSectionsForPage } = useCms();
  const isBuilder = Boolean(builderControls);
  const sections = builderControls
    ? builderControls.sections.filter((s) => s.page === page)
    : getVisualSectionsForPage(page);

  if (sections.length === 0 && !isBuilder) return null;

  const handleDragOver = (e: DragEvent) => {
    if (!isBuilder) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDropOnSection = (e: DragEvent, sectionId: string, targetIdx?: number) => {
    if (!builderControls) return;
    e.preventDefault();
    e.stopPropagation();
    const newType = e.dataTransfer.getData('application/x-mnsf-new-widget') as CmsWidgetType;
    if (newType) {
      builderControls.onDropNewWidget(sectionId, newType, targetIdx);
      return;
    }
    const movePayload = e.dataTransfer.getData('application/x-mnsf-move-widget');
    if (movePayload) {
      try {
        const parsed = JSON.parse(movePayload) as { sectionId: string; widgetId: string };
        if (parsed.sectionId && parsed.widgetId) {
          builderControls.onMoveWidgetAcross(
            parsed.sectionId,
            parsed.widgetId,
            sectionId,
            targetIdx
          );
        }
      } catch {
        // ignore invalid drag payload
      }
    }
  };

  return (
    <>
      {sections.map((sec, sIdx) => {
        const isSelectedSection =
          builderControls?.selectedSectionId === sec.id && !builderControls?.selectedWidgetId;
        const padClass =
          sec.paddingY === 'sm'
            ? 'py-6 lg:py-8'
            : sec.paddingY === 'lg'
              ? 'py-14 lg:py-20'
              : 'py-10 lg:py-14';
        const gridClass =
          sec.columns === 3
            ? 'grid-cols-1 md:grid-cols-3'
            : sec.columns === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1';
        const widthClass = sec.maxWidth === 'full' ? 'w-full px-4 sm:px-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

        return (
          <section
            key={sec.id}
            onClick={
              builderControls
                ? (e) => {
                    e.stopPropagation();
                    builderControls.onSelectSection(sec.id);
                  }
                : undefined
            }
            onDragOver={handleDragOver}
            onDrop={(e) => handleDropOnSection(e, sec.id)}
            className={`relative border-b border-stone-200 transition-all ${padClass} ${
              !sec.active && isBuilder ? 'opacity-50' : ''
            } ${
              isBuilder
                ? isSelectedSection
                  ? 'ring-2 ring-[#2563EB] ring-inset'
                  : 'hover:ring-2 hover:ring-[#2563EB]/45 hover:ring-inset'
                : ''
            }`}
            style={{ backgroundColor: sec.backgroundColor, color: sec.textColor }}
          >
            {isBuilder && builderControls && (
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A237E] text-white text-[10px] font-bold shadow-md">
                <span className="max-w-[140px] truncate">{sec.name || `Section ${sIdx + 1}`}</span>
                {!sec.active && <span className="text-amber-300">(Hidden)</span>}
                <span className="text-white/30">|</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    builderControls.onMoveSection(sec.id, -1);
                  }}
                  title="Move Section Up"
                  className="p-0.5 hover:text-[#FFB300] cursor-pointer"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    builderControls.onMoveSection(sec.id, 1);
                  }}
                  title="Move Section Down"
                  className="p-0.5 hover:text-[#FFB300] cursor-pointer"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    builderControls.onDuplicateSection(sec.id);
                  }}
                  title="Duplicate Section"
                  className="p-0.5 hover:text-[#FFB300] cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    builderControls.onDeleteSection(sec.id);
                  }}
                  title="Delete Section"
                  className="p-0.5 hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            )}

            <div className={widthClass}>
              {sec.widgets.length === 0 && isBuilder ? (
                <div className="border-2 border-dashed border-[#2563EB]/40 rounded-xl p-8 text-center text-xs text-stone-500 bg-white/60">
                  <Plus className="w-5 h-5 mx-auto mb-1 text-[#2563EB]" />
                  Drag & drop any widget from the left panel here, or click a widget to add
                </div>
              ) : (
                <div className={`grid ${gridClass} gap-6 items-start`}>
                  {sec.widgets.map((widget, wIdx) => {
                    const isSelectedWidget =
                      builderControls?.selectedSectionId === sec.id &&
                      builderControls?.selectedWidgetId === widget.id;
                    const colSpanClass =
                      widget.colSpan === 3 && sec.columns === 3
                        ? 'md:col-span-3'
                        : widget.colSpan === 2 && sec.columns >= 2
                          ? 'md:col-span-2'
                          : '';

                    return (
                      <div
                        key={widget.id}
                        draggable={isBuilder}
                        onDragStart={
                          isBuilder
                            ? (e) => {
                                e.stopPropagation();
                                e.dataTransfer.setData(
                                  'application/x-mnsf-move-widget',
                                  JSON.stringify({ sectionId: sec.id, widgetId: widget.id })
                                );
                              }
                            : undefined
                        }
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDropOnSection(e, sec.id, wIdx)}
                        onClick={
                          builderControls
                            ? (e) => {
                                e.stopPropagation();
                                builderControls.onSelectWidget(sec.id, widget.id);
                              }
                            : undefined
                        }
                        className={`relative group ${colSpanClass} ${
                          isBuilder
                            ? `cursor-pointer rounded-md p-1 transition-all ${
                                isSelectedWidget
                                  ? 'ring-2 ring-[#E65100] bg-[#E65100]/[0.03]'
                                  : 'hover:ring-1 hover:ring-[#2563EB]'
                              }`
                            : ''
                        }`}
                      >
                        {isBuilder && builderControls && (
                          <div
                            className={`absolute -top-3 right-1 z-10 flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#E65100] text-white text-[10px] font-bold shadow ${
                              isSelectedWidget
                                ? 'opacity-100'
                                : 'opacity-0 group-hover:opacity-100'
                            } transition-opacity`}
                          >
                            <GripVertical className="w-3 h-3 cursor-grab" />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                builderControls.onMoveWidget(sec.id, widget.id, -1);
                              }}
                              className="p-0.5 hover:bg-black/20 rounded cursor-pointer"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                builderControls.onMoveWidget(sec.id, widget.id, 1);
                              }}
                              className="p-0.5 hover:bg-black/20 rounded cursor-pointer"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                builderControls.onDuplicateWidget(sec.id, widget.id);
                              }}
                              className="p-0.5 hover:bg-black/20 rounded cursor-pointer"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                builderControls.onDeleteWidget(sec.id, widget.id);
                              }}
                              className="p-0.5 hover:bg-black/20 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}

                        <WidgetView
                          widget={widget}
                          lang={lang}
                          sectionTextColor={sec.textColor}
                          isBuilder={isBuilder}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
