// Book buttons lead to /welcome (the Google Maps / Instagram landing). ThinkCRM has no client web
// version any more (3 Dec 2026), so there is no web booking link.
export const BOOKING_PAGE_PATH = "/welcome";
export const BOOKING_IOS_APP_URL = process.env.NEXT_PUBLIC_BOOKING_IOS_APP_URL?.trim() || "";
export const BOOKING_ANDROID_APP_URL = process.env.NEXT_PUBLIC_BOOKING_ANDROID_APP_URL?.trim() || "";
