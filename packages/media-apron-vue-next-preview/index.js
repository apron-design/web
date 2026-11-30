import { defineComponent as a1, computed as w, openBlock as s, createElementBlock as r, Fragment as J, createStaticVNode as s1, createCommentVNode as f, createElementVNode as t, ref as v, watch as W, onBeforeUnmount as d1, createBlock as h1, Teleport as y1, normalizeStyle as F, normalizeClass as V, mergeProps as v1, createVNode as x, toDisplayString as H, withDirectives as c1, vModelText as m1, renderList as Y, nextTick as o1 } from "vue";
const g1 = ["width", "height", "viewBox"], k1 = {
  key: 0,
  d: "M23.9381 14.2077L8.93813 4.72304C8.64938 4.54022 8.28375 4.52897 7.98562 4.69397C7.68562 4.85897 7.5 5.17397 7.5 5.51522V24.4799C7.5 24.8212 7.68562 25.1362 7.98562 25.3012C8.12625 25.379 8.28188 25.4174 8.4375 25.4174C8.61188 25.4174 8.78625 25.3687 8.93813 25.273L23.9381 15.7921C24.21 15.6205 24.375 15.3215 24.375 14.9999C24.375 14.6783 24.21 14.3793 23.9381 14.2077Z",
  fill: "currentColor"
}, b1 = {
  key: 1,
  d: "M22.5 24.375H18.75C17.7131 24.375 16.875 23.5369 16.875 22.5V7.5C16.875 6.46313 17.7131 5.625 18.75 5.625H22.5C23.5369 5.625 24.375 6.46313 24.375 7.5V22.5C24.375 23.5369 23.5369 24.375 22.5 24.375ZM11.25 24.375H7.5C6.46313 24.375 5.625 23.5369 5.625 22.5V7.5C5.625 6.46313 6.46313 5.625 7.5 5.625H11.25C12.2869 5.625 13.125 6.46313 13.125 7.5V22.5C13.125 23.5369 12.2869 24.375 11.25 24.375Z",
  fill: "currentColor"
}, $1 = {
  key: 2,
  d: "M22.75 6H23.7606C24.5832 6 25.25 6.66681 25.25 7.48936V23.2606C25.25 24.0832 24.5832 24.75 23.7606 24.75H22.75C21.9274 24.75 21.2606 24.0832 21.2606 23.2606V7.48936C21.2606 6.66681 21.9274 6 22.75 6ZM18.2637 16.271L7.03218 24.3402C6.1733 24.9572 4.97681 24.7612 4.35973 23.9023C4.12582 23.5767 4 23.1859 4 22.785V7.9166C4 6.85904 4.85731 6.0017 5.91489 6.0017C6.29307 6.0017 6.66277 6.11368 6.97739 6.32351L18.2211 13.8224C18.9054 14.2788 19.0901 15.2035 18.6338 15.8878C18.5344 16.0368 18.4091 16.1666 18.2637 16.271Z",
  fill: "currentColor"
}, w1 = {
  key: 3,
  d: "M7.25 6H6.23936C5.41681 6 4.75 6.66681 4.75 7.48936V23.2606C4.75 24.0832 5.41681 24.75 6.23936 24.75H7.25C8.07256 24.75 8.73936 24.0832 8.73936 23.2606V7.48936C8.73936 6.66681 8.07256 6 7.25 6ZM11.7363 16.271L22.9678 24.3402C23.8267 24.9572 25.0232 24.7612 25.6403 23.9023C25.8742 23.5767 26 23.1859 26 22.785V7.9166C26 6.85904 25.1427 6.0017 24.0851 6.0017C23.7069 6.0017 23.3372 6.11368 23.0226 6.32351L11.7789 13.8224C11.0946 14.2788 10.9099 15.2035 11.3662 15.8878C11.4656 16.0368 11.5909 16.1666 11.7363 16.271Z",
  fill: "currentColor"
}, M1 = {
  key: 0,
  width: "16",
  height: "16",
  viewBox: "0 0 30 30"
}, V1 = {
  key: 1,
  d: "M14.0916 2.59814C15.6626 1.39584 16.8844 2.08284 16.8844 3.9722V25.442C16.8844 27.3314 15.6626 27.8466 14.2661 26.6443L7.98215 21.4916H4.49108C2.57097 21.4916 1 19.9457 1 18.0564V11.0143C1 9.12495 2.57094 7.57911 4.49108 7.57911H7.80758L14.0916 2.59814Z",
  fill: "currentColor"
}, L1 = {
  key: 2,
  d: "M20.3936 20.6385C20.0444 20.6385 19.6954 20.4667 19.5208 20.295C18.9971 19.7797 18.9971 19.0927 19.5208 18.5774C21.6154 16.5163 21.6154 13.4247 19.5208 11.3636C18.9971 10.8483 18.9971 10.1613 19.5208 9.646C20.0445 9.1307 20.7427 9.1307 21.2663 9.646C24.4083 12.5659 24.4083 17.2034 21.2663 20.1233C20.9172 20.4668 20.7426 20.6385 20.3936 20.6385Z",
  fill: "currentColor"
}, T1 = {
  key: 3,
  d: "M23.8847 22.5279C23.361 22.0126 23.361 21.3256 23.8847 20.8103C27.2012 17.5469 27.2012 12.3941 23.8847 9.1307C23.361 8.6154 23.361 7.92841 23.8847 7.41311C24.4083 6.89784 25.1065 6.89784 25.6302 7.41311C27.7248 9.47422 28.9467 12.0506 28.9467 14.7987C28.9467 17.5469 27.7248 20.295 25.6302 22.1844C25.4556 22.3561 25.1065 22.5279 24.7574 22.5279C24.4083 22.8714 24.0592 22.6997 23.8847 22.5279Z",
  fill: "currentColor"
}, x1 = {
  key: 5,
  d: "M8 6H21M8 12H21M8 18H21M3 6H3.01M3 12H3.01M3 18H3.01",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, H1 = {
  key: 6,
  d: "M23.1053 24.5421H6.89474C3.63937 24.5421 1 21.9028 1 18.6474V11.8947C1 8.63937 3.63937 6 6.89474 6H23.1053C26.3606 6 29 8.63937 29 11.8947V18.6474C29 21.9028 26.3606 24.5421 23.1053 24.5421ZM27.1644 12.7789C27.1644 9.84926 25.1507 7.94767 22.2211 7.94767H7.77895C4.84926 7.94767 2.91149 9.84926 2.91149 12.7789V17.7632C2.91149 20.6929 4.84926 22.54 7.77895 22.54H22.2211C25.1507 22.54 27.1644 20.6929 27.1644 17.7632V12.7789Z",
  fill: "currentColor"
}, S1 = {
  key: 7,
  d: "M8 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V8M21 8V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H16M16 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V16M3 16V19C3 20.1046 3.89543 21 5 21H8",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, B1 = {
  key: 1,
  width: "16",
  height: "16",
  viewBox: "0 0 30 30",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true"
}, _1 = {
  key: 2,
  width: "16",
  height: "16",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true"
}, S = /* @__PURE__ */ a1({
  __name: "MediaIcon",
  props: {
    name: {},
    size: { default: 16 }
  },
  setup(o) {
    const m = o, u = w(() => ["play", "pause", "next", "previous", "volume", "volume-low", "volume-high", "mute", "immersive"].includes(m.name) ? "0 0 30 30" : "0 0 24 24");
    return (e, c) => o.name !== "mute" && o.name !== "settings" ? (s(), r("svg", {
      key: 0,
      width: o.size,
      height: o.size,
      viewBox: u.value,
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true"
    }, [
      o.name === "play" ? (s(), r("path", k1)) : o.name === "pause" ? (s(), r("path", b1)) : o.name === "next" ? (s(), r("path", $1)) : o.name === "previous" ? (s(), r("path", w1)) : o.name.startsWith("volume") || o.name === "mute" ? (s(), r(J, { key: 4 }, [
        o.name === "mute" ? (s(), r("svg", M1, [...c[0] || (c[0] = [
          s1('<g clip-path="url(#clip0_354_26)"><path d="M13.9351 2.94738C15.5061 1.74509 16.7279 2.43208 16.7279 4.32145V25.7913C16.7279 27.6806 15.5061 28.1959 14.1096 26.9936L7.82566 21.8408H4.33458C2.41447 21.8408 0.843506 20.295 0.843506 18.4056V11.3635C0.843506 9.4742 2.41445 7.92835 4.33458 7.92835H7.65109L13.9351 2.94738Z" fill="currentColor"></path><path d="M26.858 10.4967L23.9962 13.3584L21.1366 10.4988C21.0292 10.3911 20.9017 10.3056 20.7613 10.2472C20.6208 10.1888 20.4703 10.1586 20.3182 10.1585C20.1661 10.1583 20.0155 10.1881 19.875 10.2462C19.7344 10.3043 19.6067 10.3895 19.4991 10.497C19.3917 10.6045 19.3064 10.7323 19.2484 10.8728C19.1903 11.0134 19.1605 11.164 19.1607 11.3161C19.1609 11.4682 19.1911 11.6187 19.2496 11.7592C19.3081 11.8996 19.3936 12.0271 19.5014 12.1344L22.3628 14.9958L19.4997 17.8589C19.2821 18.0764 19.1599 18.3713 19.1598 18.6789C19.1597 18.9865 19.2817 19.2815 19.4991 19.4991C19.6068 19.6074 19.7347 19.6933 19.8756 19.7521C20.0165 19.8108 20.1675 19.8412 20.3202 19.8416C20.4725 19.8423 20.6234 19.813 20.7644 19.7552C20.9053 19.6975 21.0334 19.6124 21.1413 19.505L24.0067 16.6396L26.8641 19.4971C27.0905 19.7235 27.3853 19.8387 27.6815 19.8383C27.8336 19.8387 27.9843 19.809 28.1248 19.7509C28.2653 19.6928 28.393 19.6074 28.5003 19.4997C28.6079 19.3922 28.6932 19.2644 28.7513 19.1239C28.8095 18.9833 28.8394 18.8327 28.8393 18.6806C28.8392 18.5285 28.8091 18.3779 28.7508 18.2374C28.6925 18.0968 28.6071 17.9692 28.4995 17.8617L25.6418 15.0041L28.5036 12.1423C28.9562 11.6897 28.953 10.9526 28.5001 10.5001C28.0475 10.0479 27.3102 10.0445 26.858 10.4967Z" fill="currentColor"></path></g><defs><clipPath id="clip0_354_26"><rect width="30" height="30" fill="white"></rect></clipPath></defs>', 2)
        ])])) : (s(), r("path", V1)),
        o.name === "volume-low" || o.name === "volume-high" ? (s(), r("path", L1)) : f("", !0),
        o.name === "volume-high" ? (s(), r("path", T1)) : f("", !0)
      ], 64)) : f("", !0),
      o.name === "playlist" ? (s(), r("path", x1)) : f("", !0),
      o.name === "immersive" ? (s(), r("path", H1)) : f("", !0),
      o.name === "fullscreen" ? (s(), r("path", S1)) : f("", !0)
    ], 8, g1)) : o.name === "mute" ? (s(), r("svg", B1, [...c[1] || (c[1] = [
      s1('<g clip-path="url(#clip0_354_26)"><path d="M13.9351 2.94738C15.5061 1.74509 16.7279 2.43208 16.7279 4.32145V25.7913C16.7279 27.6806 15.5061 28.1959 14.1096 26.9936L7.82566 21.8408H4.33458C2.41447 21.8408 0.843506 20.295 0.843506 18.4056V11.3635C0.843506 9.4742 2.41445 7.92835 4.33458 7.92835H7.65109L13.9351 2.94738Z" fill="currentColor"></path><path d="M26.858 10.4967L23.9962 13.3584L21.1366 10.4988C21.0292 10.3911 20.9017 10.3056 20.7613 10.2472C20.6208 10.1888 20.4703 10.1586 20.3182 10.1585C20.1661 10.1583 20.0155 10.1881 19.875 10.2462C19.7344 10.3043 19.6067 10.3895 19.4991 10.497C19.3917 10.6045 19.3064 10.7323 19.2484 10.8728C19.1903 11.0134 19.1605 11.164 19.1607 11.3161C19.1609 11.4682 19.1911 11.6187 19.2496 11.7592C19.3081 11.8996 19.3936 12.0271 19.5014 12.1344L22.3628 14.9958L19.4997 17.8589C19.2821 18.0764 19.1599 18.3713 19.1598 18.6789C19.1597 18.9865 19.2817 19.2815 19.4991 19.4991C19.6068 19.6074 19.7347 19.6933 19.8756 19.7521C20.0165 19.8108 20.1675 19.8412 20.3202 19.8416C20.4725 19.8423 20.6234 19.813 20.7644 19.7552C20.9053 19.6975 21.0334 19.6124 21.1413 19.505L24.0067 16.6396L26.8641 19.4971C27.0905 19.7235 27.3853 19.8387 27.6815 19.8383C27.8336 19.8387 27.9843 19.809 28.1248 19.7509C28.2653 19.6928 28.393 19.6074 28.5003 19.4997C28.6079 19.3922 28.6932 19.2644 28.7513 19.1239C28.8095 18.9833 28.8394 18.8327 28.8393 18.6806C28.8392 18.5285 28.8091 18.3779 28.7508 18.2374C28.6925 18.0968 28.6071 17.9692 28.4995 17.8617L25.6418 15.0041L28.5036 12.1423C28.9562 11.6897 28.953 10.9526 28.5001 10.5001C28.0475 10.0479 27.3102 10.0445 26.858 10.4967Z" fill="currentColor"></path></g><defs><clipPath id="clip0_354_26"><rect width="30" height="30" fill="white"></rect></clipPath></defs>', 2)
    ])])) : (s(), r("svg", _1, [...c[2] || (c[2] = [
      t("path", {
        d: "M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }, null, -1),
      t("path", {
        d: "M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1237 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1237 4.47575 19.896 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.2107 11.0409 1.58579 10.6658C1.9609 10.2907 2.4696 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.5143 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.8765 4.6963 4.024 4.4758 4.21 4.29C4.3958 4.104 4.6163 3.9565 4.8591 3.8559C5.1019 3.7552 5.3622 3.7034 5.625 3.7034C5.8878 3.7034 6.1481 3.7552 6.3909 3.8559C6.6337 3.9565 6.8543 4.104 7.04 4.29L7.1 4.35C7.3357 4.5805 7.635 4.7352 7.9594 4.794C8.2838 4.8528 8.6184 4.8131 8.92 4.68H9C9.2958 4.5532 9.548 4.3428 9.7257 4.0745C9.9034 3.8062 9.9987 3.4918 10 3.17V3C10 2.4696 10.2107 1.9609 10.5858 1.5858C10.9609 1.2107 11.4696 1 12 1C12.5304 1 13.0391 1.2107 13.4142 1.5858C13.7893 1.9609 14 2.4696 14 3V3.09C14.0013 3.4118 14.0966 3.7262 14.2743 3.9945C14.452 4.2628 14.7042 4.4732 15 4.6C15.3016 4.7331 15.6362 4.7728 15.9606 4.714C16.285 4.6552 16.5843 4.5005 16.82 4.27L16.88 4.21C17.0657 4.024 17.2863 3.8765 17.5291 3.7759C17.7719 3.6752 18.0322 3.6234 18.295 3.6234C18.5578 3.6234 18.8181 3.6752 19.0609 3.7759C19.3037 3.8765 19.5243 4.024 19.71 4.21C19.896 4.3958 20.0435 4.6163 20.1441 4.8591C20.2448 5.1019 20.2966 5.3622 20.2966 5.625C20.2966 5.8878 20.2448 6.1481 20.1441 6.3909C20.0435 6.6337 19.896 6.8543 19.71 7.04L19.65 7.1C19.4195 7.3357 19.2648 7.635 19.206 7.9594C19.1472 8.2838 19.1869 8.6184 19.32 8.92V9C19.4468 9.2958 19.6572 9.548 19.9255 9.7257C20.1938 9.9034 20.5082 9.9987 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }, null, -1)
    ])]));
  }
});
function u1(o) {
  return o.replace(",", ".");
}
function Z1(o) {
  let m = `WEBVTT

`;
  o = o.replace(/^\uFEFF/, "");
  const u = o.trim().split(/\n\s*\n/);
  for (const e of u) {
    const c = e.trim().split(`
`);
    if (c.length < 3) continue;
    const h = c[1].trim().match(/(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3})/);
    if (!h) continue;
    const L = u1(h[1]), y = u1(h[2]), p = c.slice(2).join(`
`).trim();
    if (p) {
      const M = p.replace(/<font[^>]*>/gi, "").replace(/<\/font>/gi, "").replace(/<color[^>]*>/gi, "").replace(/<\/color>/gi, "");
      m += `${L} --> ${y}
${M}

`;
    }
  }
  return m;
}
function r1(o) {
  return /\.srt$/i.test(o);
}
async function P1(o) {
  try {
    const m = await fetch(o);
    if (!m.ok)
      throw new Error(`Failed to load SRT file: ${m.statusText}`);
    const u = await m.text(), e = Z1(u), c = new Blob([e], { type: "text/vtt" });
    return URL.createObjectURL(c);
  } catch (m) {
    throw console.error("Error loading SRT file:", m), m;
  }
}
const R1 = ["src", "poster", "autoplay", "loop", "muted", "preload"], U1 = ["src", "default"], z1 = { class: "media-apron-video-controls-bottom" }, F1 = { class: "media-apron-video-controls-left" }, I1 = ["title"], A1 = { class: "media-apron-video-time-display" }, E1 = { class: "media-apron-video-controls-right" }, j1 = { class: "media-apron-video-volume-container" }, W1 = { class: "media-apron-video-volume-value" }, N1 = { class: "media-apron-video-volume-slider-container" }, D1 = ["title"], X1 = { class: "media-apron-video-settings-container" }, O1 = ["onClick"], q1 = { class: "media-apron-video-playlist-header" }, G1 = ["onClick"], J1 = ["src", "alt"], K1 = {
  key: 1,
  class: "media-apron-video-playlist-item-placeholder"
}, Q1 = { class: "media-apron-video-playlist-item-content" }, Y1 = { class: "media-apron-video-playlist-item-title" }, ee = {
  key: 0,
  class: "media-apron-video-playlist-item-summary"
}, Me = /* @__PURE__ */ a1({
  inheritAttrs: !1,
  __name: "Video",
  props: {
    class: {},
    src: {},
    cc: {},
    source: {},
    primaryColor: { default: "#1890ff" },
    autoplay: { type: Boolean, default: !1 },
    loop: { type: Boolean, default: !1 },
    muted: { type: Boolean, default: !1 },
    preload: { default: "metadata" },
    poster: {},
    style: {}
  },
  setup(o, { expose: m }) {
    const u = o, e = v(), c = v(), b = v(), h = v(!1), L = v(!1), y = v(u.muted), p = v(100), M = v(0), k = v(0), B = v(0), I = v(!0), _ = v(!1), C = v(!1), Z = v(!0), N = v(1), R = v(!1), D = v(0), E = v();
    let A, U;
    const e1 = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2], T = w(() => u.src || !Array.isArray(u.source) || !u.source.length ? null : u.source.map((i, a) => typeof i == "string" ? { title: `视频 ${a + 1}`, url: i } : i)), X = w(() => {
      var i;
      return (i = T.value) == null ? void 0 : i[B.value];
    }), K = w(() => {
      var i;
      return u.src || (typeof u.source == "string" ? u.source : (i = X.value) == null ? void 0 : i.url);
    }), t1 = w(() => {
      var i;
      return u.poster || ((i = X.value) == null ? void 0 : i.poster);
    }), j = w(() => {
      var i;
      return u.cc || ((i = X.value) == null ? void 0 : i.cc);
    }), O = w(() => E.value || (j.value && !r1(j.value) ? j.value : void 0)), q = w(() => k.value ? M.value / k.value * 100 : 0);
    W(j, async (i) => {
      if (U && URL.revokeObjectURL(U), U = void 0, E.value = void 0, i && r1(i))
        try {
          U = await P1(i), E.value = U;
        } catch {
          E.value = i;
        }
    }, { immediate: !0 }), W(K, () => {
      M.value = 0, k.value = 0, Z.value = !1;
    }), W(Z, (i) => {
      var d, $;
      const a = ($ = (d = e.value) == null ? void 0 : d.textTracks) == null ? void 0 : $[0];
      a && (a.mode = i ? "showing" : "hidden");
    });
    function G(i) {
      if (!Number.isFinite(i)) return "00:00";
      const a = Math.floor(i / 3600), d = Math.floor(i % 3600 / 60), $ = Math.floor(i % 60);
      return a ? `${String(a).padStart(2, "0")}:${String(d).padStart(2, "0")}:${String($).padStart(2, "0")}` : `${String(d).padStart(2, "0")}:${String($).padStart(2, "0")}`;
    }
    function Q() {
      e.value && (e.value.paused ? e.value.play() : e.value.pause());
    }
    function l() {
      e.value && (p.value = Math.round(e.value.volume * 100), y.value = e.value.muted);
    }
    function n() {
      e.value && (e.value.volume = p.value / 100, p.value && (e.value.muted = !1));
    }
    function z() {
      e.value && (e.value.muted = !e.value.muted);
    }
    function g(i) {
      if (!e.value || !k.value) return;
      const a = i.currentTarget.getBoundingClientRect();
      e.value.currentTime = Math.max(0, Math.min(1, (i.clientX - a.left) / a.width)) * k.value;
    }
    function P(i) {
      const a = i.currentTarget.getBoundingClientRect();
      D.value = Math.max(0, Math.min(100, (i.clientX - a.left) / a.width * 100));
    }
    function l1(i) {
      N.value = i, e.value && (e.value.playbackRate = i), _.value = !1;
    }
    function n1(i) {
      const a = h.value;
      B.value = i, C.value = !1, a && o1(() => {
        var d;
        return (d = e.value) == null ? void 0 : d.play();
      });
    }
    function i1() {
      T.value && B.value < T.value.length - 1 && n1(B.value + 1);
    }
    function p1() {
      c.value && (document.fullscreenElement ? document.exitFullscreen() : c.value.requestFullscreen());
    }
    function C1() {
      I.value = !0, A && clearTimeout(A), h.value && (A = setTimeout(() => {
        I.value = !1;
      }, 3e3));
    }
    function f1() {
      h.value && (A = setTimeout(() => {
        I.value = !1;
      }, 1e3));
    }
    return d1(() => {
      A && clearTimeout(A), U && URL.revokeObjectURL(U);
    }), m({ video: e }), (i, a) => (s(), h1(y1, {
      to: "body",
      disabled: !R.value
    }, [
      t("div", {
        ref_key: "container",
        ref: c,
        class: V(["media-apron-video", R.value && "immersive", !I.value && "controls-hidden", u.class]),
        style: F({ ...u.style, "--primary-color": o.primaryColor }),
        onMousemove: C1,
        onMouseleave: f1
      }, [
        t("video", v1({
          ref_key: "video",
          ref: e
        }, i.$attrs, {
          class: "media-apron-video-element",
          src: K.value,
          poster: t1.value,
          autoplay: o.autoplay,
          loop: o.loop,
          muted: o.muted,
          preload: o.preload,
          onClick: Q,
          onPlay: a[0] || (a[0] = (d) => h.value = !0),
          onPause: a[1] || (a[1] = (d) => h.value = !1),
          onTimeupdate: a[2] || (a[2] = (d) => {
            var $;
            return M.value = (($ = e.value) == null ? void 0 : $.currentTime) || 0;
          }),
          onDurationchange: a[3] || (a[3] = (d) => {
            var $;
            return k.value = (($ = e.value) == null ? void 0 : $.duration) || 0;
          }),
          onVolumechange: l,
          onWaiting: a[4] || (a[4] = (d) => L.value = !0),
          onCanplay: a[5] || (a[5] = (d) => L.value = !1),
          onEnded: i1
        }), [
          O.value ? (s(), r("track", {
            key: 0,
            kind: "subtitles",
            src: O.value,
            srclang: "zh",
            label: "中文字幕",
            default: Z.value
          }, null, 8, U1)) : f("", !0)
        ], 16, R1),
        t("div", {
          class: V(["media-apron-video-loading", L.value && "visible"])
        }, [...a[13] || (a[13] = [
          t("div", { class: "media-apron-video-loading-spinner" }, null, -1)
        ])], 2),
        t("div", {
          class: V(["media-apron-video-controls", !I.value && "hidden"])
        }, [
          t("div", {
            ref_key: "progressTrack",
            ref: b,
            class: "media-apron-video-progress-container",
            onClick: g,
            onMousemove: P
          }, [
            a[14] || (a[14] = t("div", { class: "media-apron-video-progress-background" }, null, -1)),
            t("div", {
              class: "media-apron-video-progress-preview",
              style: F({ width: `${D.value}%` })
            }, null, 4),
            t("div", {
              class: "media-apron-video-progress-bar",
              style: F({ width: `${q.value}%` })
            }, null, 4),
            t("div", {
              class: "media-apron-video-progress-hover",
              style: F({ left: `${D.value}%` })
            }, null, 4)
          ], 544),
          t("div", z1, [
            t("div", F1, [
              t("button", {
                class: "media-apron-video-button media-apron-video-play-button",
                title: h.value ? "暂停" : "播放",
                onClick: Q
              }, [
                x(S, {
                  name: h.value ? "pause" : "play",
                  size: 15
                }, null, 8, ["name"])
              ], 8, I1),
              T.value && B.value < T.value.length - 1 ? (s(), r("button", {
                key: 0,
                class: "media-apron-video-button media-apron-video-play-button",
                title: "下一个",
                onClick: i1
              }, [
                x(S, {
                  name: "next",
                  size: 15
                })
              ])) : f("", !0),
              t("div", A1, H(G(M.value)) + " / " + H(G(k.value)), 1)
            ]),
            t("div", E1, [
              t("div", j1, [
                t("span", W1, H(y.value ? "静音" : `${p.value}%`), 1),
                t("div", N1, [
                  c1(t("input", {
                    "onUpdate:modelValue": a[6] || (a[6] = (d) => p.value = d),
                    type: "range",
                    min: "0",
                    max: "100",
                    class: "media-apron-video-volume-slider",
                    style: F({ "--volume-level": `${p.value}%` }),
                    onInput: n
                  }, null, 36), [
                    [
                      m1,
                      p.value,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                t("button", {
                  class: "media-apron-video-button media-apron-video-icon-button",
                  title: y.value ? "取消静音" : "静音",
                  onClick: z
                }, [
                  x(S, {
                    name: y.value || p.value === 0 ? "mute" : p.value <= 33 ? "volume" : p.value <= 66 ? "volume-low" : "volume-high"
                  }, null, 8, ["name"])
                ], 8, D1)
              ]),
              t("div", X1, [
                t("button", {
                  class: "media-apron-video-button media-apron-video-icon-button",
                  title: "设置",
                  onClick: a[7] || (a[7] = (d) => _.value = !_.value)
                }, [
                  x(S, { name: "settings" })
                ]),
                t("div", {
                  class: V(["media-apron-video-settings-menu", _.value && "visible"])
                }, [
                  O.value ? (s(), r("button", {
                    key: 0,
                    class: "media-apron-video-menu-item",
                    onClick: a[8] || (a[8] = (d) => Z.value = !Z.value)
                  }, H(Z.value ? "关闭字幕" : "开启字幕"), 1)) : f("", !0),
                  (s(), r(J, null, Y(e1, (d) => t("button", {
                    key: d,
                    class: V(["media-apron-video-menu-item", N.value === d && "selected"]),
                    onClick: ($) => l1(d)
                  }, H(d) + "x", 11, O1)), 64))
                ], 2)
              ]),
              T.value && T.value.length > 0 ? (s(), r("button", {
                key: 0,
                class: "media-apron-video-button media-apron-video-icon-button",
                title: "播放列表",
                onClick: a[9] || (a[9] = (d) => C.value = !C.value)
              }, [
                x(S, { name: "playlist" })
              ])) : f("", !0),
              t("button", {
                class: "media-apron-video-button media-apron-video-icon-button",
                title: "沉浸模式",
                onClick: a[10] || (a[10] = (d) => R.value = !R.value)
              }, [
                x(S, { name: "immersive" })
              ]),
              t("button", {
                class: "media-apron-video-button media-apron-video-icon-button",
                title: "全屏",
                onClick: p1
              }, [
                x(S, { name: "fullscreen" })
              ])
            ])
          ])
        ], 2),
        C.value && T.value ? (s(), r("button", {
          key: 0,
          class: "media-apron-video-playlist-overlay",
          "aria-label": "关闭播放列表",
          onClick: a[11] || (a[11] = (d) => C.value = !1)
        })) : f("", !0),
        T.value ? (s(), r("div", {
          key: 1,
          class: V(["media-apron-video-playlist", C.value && "visible"])
        }, [
          t("div", q1, [
            a[15] || (a[15] = t("span", null, "播放列表", -1)),
            t("button", {
              onClick: a[12] || (a[12] = (d) => C.value = !1)
            }, "×")
          ]),
          (s(!0), r(J, null, Y(T.value, (d, $) => (s(), r("button", {
            key: `${d.url}-${$}`,
            class: V(["media-apron-video-playlist-item", $ === B.value && "active"]),
            onClick: ($e) => n1($)
          }, [
            d.poster ? (s(), r("img", {
              key: 0,
              class: "media-apron-video-playlist-item-thumb",
              src: d.poster,
              alt: d.title
            }, null, 8, J1)) : (s(), r("span", K1, "▶")),
            t("span", Q1, [
              t("span", Y1, H(d.title), 1),
              d.summary ? (s(), r("span", ee, H(d.summary), 1)) : f("", !0)
            ])
          ], 10, G1))), 128))
        ], 2)) : f("", !0)
      ], 38)
    ], 8, ["disabled"]));
  }
});
function te(o) {
  const m = o.split(":");
  if (m.length !== 2) return 0;
  const u = parseInt(m[0], 10), e = m[1].split("."), c = parseInt(e[0], 10), b = e[1] ? parseInt(e[1].padEnd(3, "0").slice(0, 3), 10) : 0;
  return u * 60 + c + b / 1e3;
}
function oe(o) {
  const m = [], u = o.split(`
`);
  for (const e of u) {
    const c = /\[(\d{2}:\d{2}(?:\.\d{2,3})?)\]/g, b = [];
    let h;
    for (; (h = c.exec(e)) !== null; )
      b.push(h[1]);
    if (b.length === 0) continue;
    const L = e.replace(c, "").trim();
    for (const y of b) {
      const p = te(y);
      m.push({ time: p, text: L });
    }
  }
  return m.sort((e, c) => e.time - c.time), m;
}
function ae(o, m) {
  if (o.length === 0) return -1;
  for (let u = o.length - 1; u >= 0; u--)
    if (m >= o[u].time)
      return u;
  return -1;
}
const le = {
  key: 0,
  class: "media-apron-audio-poster-container"
}, ne = ["src", "alt"], ie = ["src", "autoplay", "loop", "muted", "preload"], se = { class: "media-apron-audio-controls" }, ue = { class: "media-apron-audio-controls-bottom" }, re = { class: "media-apron-audio-controls-left" }, de = { class: "media-apron-audio-time-display" }, ve = { class: "media-apron-audio-controls-center" }, ce = ["disabled"], me = ["title"], pe = ["disabled"], Ce = { class: "media-apron-audio-controls-right" }, fe = { class: "media-apron-audio-volume-container" }, he = { class: "media-apron-audio-volume-value" }, ye = { class: "media-apron-audio-volume-slider-container" }, ge = ["title"], ke = {
  key: 2,
  class: "media-apron-audio-playlist"
}, be = ["onClick"], Ve = /* @__PURE__ */ a1({
  inheritAttrs: !1,
  __name: "Audio",
  props: {
    class: {},
    src: {},
    source: {},
    poster: {},
    lyrics: {},
    primaryColor: { default: "#333333" },
    autoplay: { type: Boolean, default: !1 },
    loop: { type: Boolean, default: !1 },
    muted: { type: Boolean, default: !1 },
    preload: { default: "metadata" },
    style: {}
  },
  setup(o, { expose: m }) {
    const u = o, e = v(), c = v(), b = v(!1), h = v(!1), L = v(u.muted), y = v(100), p = v(0), M = v(0), k = v(0), B = v(!1), I = v(0), _ = v([]), C = w(() => u.src || !Array.isArray(u.source) || !u.source.length ? null : u.source.map((l, n) => typeof l == "string" ? { title: `音频 ${n + 1}`, url: l } : l)), Z = w(() => {
      var l;
      return (l = C.value) == null ? void 0 : l[k.value];
    }), N = w(() => {
      var l;
      return u.src || ((l = Z.value) == null ? void 0 : l.url);
    }), R = w(() => {
      var l;
      return u.poster || ((l = Z.value) == null ? void 0 : l.poster);
    }), D = w(() => {
      var l;
      return u.src ? u.lyrics : (l = Z.value) == null ? void 0 : l.lyrics;
    }), E = w(() => M.value ? p.value / M.value * 100 : 0), A = w(() => ae(_.value, p.value));
    W(D, async (l) => {
      if (_.value = [], !!l)
        try {
          const n = await fetch(l);
          _.value = oe(await n.text());
        } catch {
          _.value = [];
        }
    }, { immediate: !0 }), W(A, async (l) => {
      var z;
      await o1();
      const n = (z = c.value) == null ? void 0 : z.children[l];
      n == null || n.scrollIntoView({ behavior: "smooth", block: "center" });
    }), W(N, () => {
      p.value = 0, M.value = 0, h.value = !0;
    });
    function U(l) {
      if (!Number.isFinite(l)) return "00:00";
      const n = Math.floor(l / 3600), z = Math.floor(l % 3600 / 60), g = Math.floor(l % 60);
      return n ? `${String(n).padStart(2, "0")}:${String(z).padStart(2, "0")}:${String(g).padStart(2, "0")}` : `${String(z).padStart(2, "0")}:${String(g).padStart(2, "0")}`;
    }
    function e1() {
      e.value && (e.value.paused ? e.value.play() : e.value.pause());
    }
    function T() {
      e.value && (p.value = e.value.currentTime);
    }
    function X() {
      e.value && (y.value = Math.round(e.value.volume * 100), L.value = e.value.muted);
    }
    function K() {
      e.value && (e.value.volume = y.value / 100, y.value && (e.value.muted = !1));
    }
    function t1() {
      e.value && (e.value.muted = !e.value.muted);
    }
    function j(l) {
      if (!e.value || !M.value) return;
      const n = l.currentTarget.getBoundingClientRect();
      e.value.currentTime = Math.max(0, Math.min(1, (l.clientX - n.left) / n.width)) * M.value;
    }
    function O(l) {
      const n = l.currentTarget.getBoundingClientRect();
      I.value = Math.max(0, Math.min(100, (l.clientX - n.left) / n.width * 100));
    }
    function q(l) {
      k.value = l, B.value = !1, o1(() => {
        var n;
        b.value && ((n = e.value) == null || n.play());
      });
    }
    function G() {
      C.value && k.value < C.value.length - 1 && q(k.value + 1);
    }
    function Q() {
      C.value && k.value > 0 && q(k.value - 1);
    }
    return d1(() => {
      var l;
      (l = e.value) == null || l.pause();
    }), m({ audio: e }), (l, n) => {
      var z;
      return s(), r("div", {
        class: V(["media-apron-audio", R.value && "with-poster", u.class]),
        style: F({ ...u.style, "--primary-color": o.primaryColor })
      }, [
        R.value ? (s(), r("div", le, [
          t("img", {
            class: "media-apron-audio-poster",
            src: R.value,
            alt: ((z = Z.value) == null ? void 0 : z.title) || "Audio cover"
          }, null, 8, ne)
        ])) : f("", !0),
        _.value.length ? (s(), r("div", {
          key: 1,
          class: V(["media-apron-audio-lyrics-container", R.value && "with-poster"]),
          ref_key: "lyricsContainer",
          ref: c
        }, [
          (s(!0), r(J, null, Y(_.value, (g, P) => (s(), r("div", {
            key: `${g.time}-${P}`,
            class: V(["media-apron-audio-lyrics-line", P === A.value && "active"])
          }, H(g.text), 3))), 128))
        ], 2)) : f("", !0),
        t("audio", v1({
          ref_key: "audio",
          ref: e
        }, l.$attrs, {
          class: "media-apron-audio-element",
          src: N.value,
          autoplay: o.autoplay,
          loop: o.loop,
          muted: o.muted,
          preload: o.preload,
          onPlay: n[0] || (n[0] = (g) => b.value = !0),
          onPause: n[1] || (n[1] = (g) => b.value = !1),
          onTimeupdate: T,
          onDurationchange: n[2] || (n[2] = (g) => {
            var P;
            return M.value = ((P = e.value) == null ? void 0 : P.duration) || 0;
          }),
          onVolumechange: X,
          onWaiting: n[3] || (n[3] = (g) => h.value = !0),
          onCanplay: n[4] || (n[4] = (g) => h.value = !1),
          onEnded: G
        }), null, 16, ie),
        t("div", {
          class: V(["media-apron-audio-loading", h.value && "visible"])
        }, [...n[7] || (n[7] = [
          t("div", { class: "media-apron-audio-loading-spinner" }, null, -1)
        ])], 2),
        t("div", se, [
          R.value ? (s(), r("div", {
            key: 0,
            class: "media-apron-audio-progress-container",
            onClick: j,
            onMousemove: O
          }, [
            n[8] || (n[8] = t("div", { class: "media-apron-audio-progress-background" }, null, -1)),
            t("div", {
              class: "media-apron-audio-progress-preview",
              style: F({ width: `${I.value}%` })
            }, null, 4),
            t("div", {
              class: "media-apron-audio-progress-bar",
              style: F({ width: `${E.value}%` })
            }, null, 4),
            t("div", {
              class: "media-apron-audio-progress-hover",
              style: F({ left: `${I.value}%` })
            }, null, 4)
          ], 32)) : f("", !0),
          t("div", ue, [
            t("div", re, [
              t("div", de, H(U(p.value)) + " / " + H(U(M.value)), 1)
            ]),
            t("div", ve, [
              C.value && C.value.length > 1 ? (s(), r("button", {
                key: 0,
                class: "media-apron-audio-button media-apron-audio-play-button",
                disabled: k.value <= 0,
                title: "上一首",
                onClick: Q
              }, [
                x(S, {
                  name: "previous",
                  size: 15
                })
              ], 8, ce)) : f("", !0),
              t("button", {
                class: V(["media-apron-audio-button media-apron-audio-play-button", b.value && "active"]),
                title: b.value ? "暂停" : "播放",
                onClick: e1
              }, [
                x(S, {
                  name: b.value ? "pause" : "play",
                  size: 15
                }, null, 8, ["name"])
              ], 10, me),
              C.value && C.value.length > 1 ? (s(), r("button", {
                key: 1,
                class: "media-apron-audio-button media-apron-audio-play-button",
                disabled: k.value >= C.value.length - 1,
                title: "下一首",
                onClick: G
              }, [
                x(S, {
                  name: "next",
                  size: 15
                })
              ], 8, pe)) : f("", !0)
            ]),
            t("div", Ce, [
              t("div", fe, [
                t("span", he, H(L.value ? "静音" : `${y.value}%`), 1),
                t("div", ye, [
                  c1(t("input", {
                    "onUpdate:modelValue": n[5] || (n[5] = (g) => y.value = g),
                    type: "range",
                    min: "0",
                    max: "100",
                    class: "media-apron-audio-volume-slider",
                    style: F({ "--volume-level": `${y.value}%` }),
                    onInput: K
                  }, null, 36), [
                    [
                      m1,
                      y.value,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                t("button", {
                  class: "media-apron-audio-button media-apron-audio-icon-button",
                  title: L.value ? "取消静音" : "静音",
                  onClick: t1
                }, [
                  x(S, {
                    name: L.value || y.value === 0 ? "mute" : y.value <= 33 ? "volume" : y.value <= 66 ? "volume-low" : "volume-high"
                  }, null, 8, ["name"])
                ], 8, ge)
              ]),
              C.value && C.value.length > 0 ? (s(), r("button", {
                key: 0,
                class: "media-apron-audio-button media-apron-audio-icon-button",
                title: "播放列表",
                onClick: n[6] || (n[6] = (g) => B.value = !B.value)
              }, [
                x(S, { name: "playlist" })
              ])) : f("", !0)
            ])
          ])
        ]),
        B.value && C.value ? (s(), r("div", ke, [
          (s(!0), r(J, null, Y(C.value, (g, P) => (s(), r("button", {
            key: `${g.url}-${P}`,
            class: V(["media-apron-audio-playlist-item", P === k.value && "active"]),
            onClick: (l1) => q(P)
          }, H(g.title), 11, be))), 128))
        ])) : f("", !0)
      ], 6);
    };
  }
});
export {
  Ve as Audio,
  Me as Video
};
//# sourceMappingURL=index.esm.js.map
