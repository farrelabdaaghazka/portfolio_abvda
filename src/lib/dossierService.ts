import { supabase, getPublicAssetUrl } from './supabase';
import {
    ABOUT_COPY,
    ABOUT_METADATA,
    DOMAINS,
    DOMAIN_PILLARS,
    EXPERIENCE_ROLES,
    FOLDERS,
    LAB_QUOTE,
    PROFILE,
    SDG_ITEMS,
    SOCIAL_LINKS,
    TECHNICAL_STACK_GROUPS,
    VIEW_PRESETS,
} from '../data/portfolioData';
import type {
    DomainItem,
    DomainPillar,
    ExperienceItem,
    FolderId,
    FolderTab,
    LabItem,
    MetadataField,
    ProfileData,
    ProjectItem,
    SdgItem,
    SocialLink,
    SpreadRecord,
    StackLogoGroup,
    ViewPreset,
    ViewPresetId,
} from '../types/portfolio';

function withDownloadParam(url: string | null, fileName?: string): string {
    if (!url) return '';
    if (!fileName) return url;
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}download=${encodeURIComponent(fileName)}`;
}

export async function fetchDossierData(presetId: ViewPresetId = 'default') {
    const [
        profileRes,
        socialsRes,
        sdgRes,
        labelsRes,
        presetsRes,
        foldersRes,
        aboutEdRes,
        aboutMetaRes,
        aboutCardsRes,
        stackGroupsRes,
        stackItemsRes,
        expRes,
        projectsRes,
        presetOrderRes,
    ] = await Promise.all([
        supabase
            .from('profile')
            .select(`*, portrait:media_assets!portrait_asset_id(*), mark:media_assets!mark_asset_id(*)`)
            .eq('id', 1)
            .single(),
        supabase.from('social_links').select('*').order('sort_order'),
        supabase.from('sdg_items').select(`*, icon:media_assets!icon_asset_id(*)`).order('sort_order'),
        supabase.from('ui_labels').select('*'),
        supabase.from('view_presets').select(`*, cv:media_assets!cv_asset_id(*)`).order('sort_order'),
        supabase.from('folders').select('*').order('sort_order'),
        supabase.from('about_editorial').select('*').eq('folder_id', 'about').single(),
        supabase.from('about_metadata_fields').select('*').eq('folder_id', 'about').order('sort_order'),
        supabase.from('about_cards').select('*').eq('folder_id', 'about').order('sort_order'),
        supabase.from('tech_stack_groups').select('*').order('sort_order'),
        supabase.from('tech_stack_items').select(`*, icon:media_assets!icon_asset_id(*)`).order('sort_order'),
        supabase.from('experiences').select(`*, tags:experience_tags(*)`).order('sort_order'),
        supabase.from('projects').select(`
      *,
      tech_stack:project_tech_stack(sort_order, tech:tech_stack_items(*, icon:media_assets!icon_asset_id(*))),
      steps:project_steps(*),
      artifacts:project_artifacts(*),
      figures:project_figures(*, image:media_assets!image_asset_id(*)),
      slides:project_slides(*, bullets:project_slide_bullets(*), metrics:project_slide_metrics(*))
    `),
        supabase.from('preset_project_orders').select('*').eq('preset_id', presetId).order('sort_order'),
    ]);

    if (profileRes.error) throw profileRes.error;

    const labels = (labelsRes.data ?? []).reduce<Record<string, string>>((acc, row) => {
        acc[row.label_key] = row.label_value;
        return acc;
    }, {});

    const portraitUrl = getPublicAssetUrl(
        profileRes.data.portrait?.bucket_name,
        profileRes.data.portrait?.storage_path,
    );
    const markUrl = getPublicAssetUrl(
        profileRes.data.mark?.bucket_name,
        profileRes.data.mark?.storage_path,
    );

    const firstName = profileRes.data.first_name || PROFILE.firstName;
    const lastName = profileRes.data.last_name || PROFILE.lastName;

    const profile: ProfileData = {
        ...PROFILE,
        brandTitle: profileRes.data.brand_title || PROFILE.brandTitle,
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`.trim() || PROFILE.fullName,
        email: profileRes.data.email || PROFILE.email,
        hook: profileRes.data.hook || PROFILE.hook,
        statement: profileRes.data.statement || PROFILE.statement,
        portraitSrc: portraitUrl || PROFILE.portraitSrc,
        portraitAlt: profileRes.data.portrait?.alt_text || PROFILE.portraitAlt,
        portraitCaption: profileRes.data.portrait_caption || PROFILE.portraitCaption,
        markSrc: markUrl || PROFILE.markSrc,
        markAlt: profileRes.data.mark?.alt_text || PROFILE.markAlt,
        introLabel: profileRes.data.intro_label || PROFILE.introLabel,
    };

    const viewPresets: Record<ViewPresetId, ViewPreset> = { ...VIEW_PRESETS };
    for (const p of presetsRes.data ?? []) {
        const id = p.id as ViewPresetId;
        if (!viewPresets[id]) continue;
        const rawCvUrl =
            getPublicAssetUrl(p.cv?.bucket_name, p.cv?.storage_path)?.replace(
                /\.pdf\.pdf$/i,
                '.pdf',
            ) ?? null;
        const cvFileName = (p.cv_download_name || viewPresets[id].cvFileName).replace(
            /\.pdf\.pdf$/i,
            '.pdf',
        );
        viewPresets[id] = {
            ...viewPresets[id],
            id,
            shortLabel: p.short_label || viewPresets[id].shortLabel,
            label: p.label || viewPresets[id].label,
            editionStamp: p.edition_stamp || viewPresets[id].editionStamp,
            editionNote: p.edition_note || viewPresets[id].editionNote,
            cvUrl: rawCvUrl ? withDownloadParam(rawCvUrl, cvFileName) : viewPresets[id].cvUrl,
            cvFileName,
            cvButtonLabel: p.cv_button_label || viewPresets[id].cvButtonLabel,
        };
    }

    const folders: FolderTab[] =
        (foldersRes.data ?? []).length > 0
            ? (foldersRes.data ?? []).map((f, idx) => ({
                id: f.id as FolderId,
                no: String(f.sort_order ?? idx + 1).padStart(2, '0'),
                label: f.label,
            }))
            : FOLDERS;

    const socials: SocialLink[] =
        (socialsRes.data ?? []).length > 0
            ? (socialsRes.data ?? []).map((s) => ({
                label: s.platform_name,
                detail: s.handle_display,
                href: s.url,
            }))
            : SOCIAL_LINKS;

    const sdgItems: SdgItem[] =
        (sdgRes.data ?? []).length > 0
            ? (sdgRes.data ?? []).map((s, idx) => {
                const fallbackSdg = SDG_ITEMS.find((item) => item.code === s.code);
                const remoteSrc = getPublicAssetUrl(s.icon?.bucket_name, s.icon?.storage_path);
                return {
                    id: s.id || s.code || `sdg-${idx}`,
                    code: s.code,
                    src: remoteSrc || fallbackSdg?.src || '',
                    alt: s.icon?.alt_text || fallbackSdg?.alt || s.title,
                };
            })
            : SDG_ITEMS;

    const orderMap = new Map(
        (presetOrderRes.data ?? []).map((o) => [o.project_slug, o.sort_order]),
    );

    const sortedRaw = (projectsRes.data ?? []).sort(
        (a, b) => (orderMap.get(a.slug) ?? 999) - (orderMap.get(b.slug) ?? 999),
    );

    const mapBaseRecord = (proj: any, index: number) => ({
        slug: proj.slug,
        no: String(index + 1).padStart(2, '0'),
        sourceFolder: proj.folder_id as FolderId,
        year: proj.year,
        title: proj.title,
        sector: proj.sector,
        evidence: proj.summary_badge,
        tool: proj.primary_tool,
        meta: proj.summary_badge,
        githubUrl: proj.github_url || profile.githubUrl,
        liveDemoUrl: proj.live_url || undefined,
        href: proj.live_url || undefined,
        deckUrl: proj.deck_pdf_url || undefined,
        problem: proj.problem,
        approach: proj.approach,
        impact: proj.impact,
        formula: proj.formula,
        formulaMeta: proj.formula_meta,
        auditState: proj.audit_state,
        stack: (proj.tech_stack ?? [])
            .sort((a: any, b: any) => a.sort_order - b.sort_order)
            .map((ts: any) => ts.tech?.name)
            .filter(Boolean),
        steps: (proj.steps ?? [])
            .sort((a: any, b: any) => a.step_order - b.step_order)
            .map((st: any) => st.instruction),
        artifacts: (proj.artifacts ?? [])
            .sort((a: any, b: any) => a.sort_order - b.sort_order)
            .map((ar: any) => ({
                badge: ar.badge,
                badgeClass: ar.badge_style,
                label: ar.label,
                href: ar.url || undefined,
                statusText: ar.status_text || undefined,
            })),
        figures: (proj.figures ?? [])
            .sort((a: any, b: any) => a.sort_order - b.sort_order)
            .map((fig: any) => ({
                id: fig.id,
                plateNo: fig.plate_no,
                title: fig.title,
                src: getPublicAssetUrl(fig.image?.bucket_name, fig.image?.storage_path) ?? '',
                alt: fig.image?.alt_text || fig.title,
                caption: fig.caption,
                sourceNote: fig.source_note || 'Archive Plate · Click or tap to zoom, drag to pan',
            })),
        slides: (proj.slides ?? [])
            .sort((a: any, b: any) => a.sort_order - b.sort_order)
            .map((sl: any) => ({
                id: sl.id,
                slideNo: sl.slide_no,
                kicker: sl.kicker,
                title: sl.title,
                summary: sl.summary,
                footnote: sl.footnote,
                bullets: (sl.bullets ?? [])
                    .sort((a: any, b: any) => a.sort_order - b.sort_order)
                    .map((b: any) => b.bullet_text),
                metrics: (sl.metrics ?? [])
                    .sort((a: any, b: any) => a.sort_order - b.sort_order)
                    .map((m: any) => ({ label: m.metric_label, value: m.metric_value })),
            })),
    });

    const worksRaw = sortedRaw.filter((p) => p.folder_id === 'works');
    const labRaw = sortedRaw.filter((p) => p.folder_id === 'lab');

    const orderedProjects = worksRaw.map((p, idx) =>
        mapBaseRecord(p, idx),
    ) as unknown as ProjectItem[];

    const orderedLabItems = labRaw.map((p, idx) =>
        mapBaseRecord(p, worksRaw.length + idx),
    ) as unknown as LabItem[];

    const spreadRecords = [...orderedProjects, ...orderedLabItems] as unknown as SpreadRecord[];

    const aboutFolderRow = (foldersRes.data ?? []).find((f) => f.id === 'about');
    const labFolderRow = (foldersRes.data ?? []).find((f) => f.id === 'lab');

    const aboutCopy = {
        sectionCode: aboutFolderRow?.section_code || ABOUT_COPY.sectionCode,
        heading: aboutFolderRow?.heading || ABOUT_COPY.heading,
        serifLead: aboutEdRes.data?.serif_lead || ABOUT_COPY.serifLead,
        thesis: aboutEdRes.data?.thesis_body || ABOUT_COPY.thesis,
        stackHeading: aboutEdRes.data?.stack_heading || ABOUT_COPY.stackHeading,
    };

    const aboutMetadata: MetadataField[] =
        (aboutMetaRes.data ?? []).length > 0
            ? (aboutMetaRes.data ?? []).map((m: any) => ({
                label: m.field_label ?? m.label ?? '',
                value: m.field_value ?? m.value ?? '',
            }))
            : ABOUT_METADATA;

    const domainRows = (aboutCardsRes.data ?? []).filter((c) => c.card_type === 'domain');
    const domains: DomainItem[] =
        domainRows.length > 0
            ? domainRows.map((d, idx) => ({
                no: String(d.sort_order ?? idx + 1).padStart(2, '0'),
                title: d.title,
                copy: d.body_copy,
            }))
            : DOMAINS;

    const pillarRows = (aboutCardsRes.data ?? []).filter((c) => c.card_type === 'pillar');
    const domainPillars: DomainPillar[] =
        pillarRows.length > 0
            ? pillarRows.map((p, idx) => ({
                no: String(p.sort_order ?? idx + 1).padStart(2, '0'),
                title: p.title,
                copy: p.body_copy,
            }))
            : DOMAIN_PILLARS;

    const localTileMap = new Map(
        TECHNICAL_STACK_GROUPS.flatMap((g) => g.items).map((item) => [item.id, item]),
    );

    const stackGroups: StackLogoGroup[] =
        (stackGroupsRes.data ?? []).length > 0
            ? (stackGroupsRes.data ?? []).map((grp, idx) => ({
                no: String(grp.sort_order ?? idx + 1).padStart(2, '0'),
                title: grp.title,
                items: (stackItemsRes.data ?? [])
                    .filter((item) => item.group_id === grp.id)
                    .map((item) => {
                        const localTile = localTileMap.get(item.id);
                        const remoteSrc = getPublicAssetUrl(
                            item.icon?.bucket_name,
                            item.icon?.storage_path,
                        );
                        return {
                            id: item.id,
                            name: item.name,
                            fileName: item.icon?.storage_path || localTile?.fileName || '',
                            fallbackCode: item.fallback_code || localTile?.fallbackCode || '',
                            src: remoteSrc || localTile?.src,
                        };
                    }),
            }))
            : TECHNICAL_STACK_GROUPS;

    const experiences: ExperienceItem[] =
        (expRes.data ?? []).length > 0
            ? (expRes.data ?? []).map((exp, idx) => ({
                no: String(exp.sort_order ?? idx + 1).padStart(2, '0'),
                year: exp.year_period,
                org: exp.organization,
                role: exp.role_title,
                description: exp.description,
                tags: (exp.tags ?? [])
                    .sort((a: any, b: any) => a.sort_order - b.sort_order)
                    .map((t: any) => t.tag_name)
                    .join(', '),
            }))
            : EXPERIENCE_ROLES;

    return {
        profile,
        socials,
        sdgItems,
        labels,
        viewPresets,
        folders,
        aboutCopy,
        aboutMetadata,
        domains,
        domainPillars,
        stackGroups,
        experiences,
        labQuote: labFolderRow?.quote_text || LAB_QUOTE,
        orderedProjects,
        orderedLabItems,
        spreadRecords,
    };
}