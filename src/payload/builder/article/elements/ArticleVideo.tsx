import {
  elementBackgroundClass,
  elementBackgroundDefaults,
  elementBackgroundFields,
  elementBackgroundStyle,
  inlineValue,
  textValue,
  videoAspectOptions,
  widthOptions,
  type ArticleComponentConfig,
} from "./shared";

function getYouTubeVideoId(url: URL) {
  const hostname = url.hostname.replace(/^www\./, "").toLowerCase();

  if (hostname === "youtu.be") {
    return url.pathname.split("/").filter(Boolean)[0] ?? "";
  }

  if (!hostname.endsWith("youtube.com") && !hostname.endsWith("youtube-nocookie.com")) {
    return "";
  }

  if (url.pathname.startsWith("/embed/") || url.pathname.startsWith("/shorts/")) {
    return url.pathname.split("/").filter(Boolean)[1] ?? "";
  }

  return url.searchParams.get("v") ?? "";
}

function getVideoEmbedUrl(value: string | undefined) {
  const rawUrl = textValue(value).trim();

  if (!rawUrl) {
    return "";
  }

  try {
    const url = new URL(rawUrl);
    const youtubeId = getYouTubeVideoId(url);

    if (/^[a-zA-Z0-9_-]{6,}$/.test(youtubeId)) {
      return `https://www.youtube-nocookie.com/embed/${youtubeId}`;
    }

    const hostname = url.hostname.replace(/^www\./, "").toLowerCase();
    const vimeoMatch = url.pathname.match(/\/(?:video\/)?(\d+)/);

    if (hostname.endsWith("vimeo.com") && vimeoMatch?.[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }
  } catch {
    return "";
  }

  return "";
}

function isDirectVideoUrl(value: string | undefined) {
  return /\.(mp4|ogg|webm)(?:[?#].*)?$/i.test(textValue(value).trim());
}

function VideoFrame({ title, url }: { title?: string; url?: string }) {
  const videoUrl = textValue(url).trim();
  const embedUrl = getVideoEmbedUrl(videoUrl);

  if (embedUrl) {
    return (
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="article-video-frame"
        src={embedUrl}
        title={textValue(title, "Article video")}
      />
    );
  }

  if (isDirectVideoUrl(videoUrl)) {
    return <video className="article-video-frame" controls playsInline src={videoUrl} title={textValue(title, "Article video")} />;
  }

  return (
    <div className="article-video-empty">
      <span>Video</span>
      <small>Paste a YouTube, Vimeo or MP4 URL</small>
    </div>
  );
}

export const ArticleVideo = {
  defaultProps: {
    aspect: "wide",
    ...elementBackgroundDefaults(),
    caption: "",
    title: "Article video",
    url: "",
    width: "default",
  },
  fields: {
    url: { label: "Video URL", type: "text" },
    title: { contentEditable: true, label: "Title", type: "text" },
    caption: { contentEditable: true, label: "Caption", type: "textarea" },
    width: { label: "Width", options: widthOptions, type: "select" },
    aspect: { label: "Shape", options: videoAspectOptions, type: "select" },
    ...elementBackgroundFields("Video background"),
  },
  label: "Video",
  render: (props) => (
    <figure
      className={`article-element article-video article-width-${props.width ?? "default"} article-video-${props.aspect ?? "wide"} ${elementBackgroundClass(props)}`}
      style={elementBackgroundStyle(props)}
    >
      <VideoFrame title={props.title} url={props.url} />
      {props.caption ? <figcaption>{inlineValue(props.caption) ?? props.caption}</figcaption> : null}
    </figure>
  ),
} satisfies ArticleComponentConfig<"ArticleVideo">;
