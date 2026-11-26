/** Checkout destinations keyed by internal product id. */
export const CHECKOUT_URLS = {
  thefinals: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fthefinals&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
  hwidSpoofer: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
};

export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/the-finals', CHECKOUT_URLS.thefinals],
  ['/go/the-finals/', CHECKOUT_URLS.thefinals],
  ['/go/battlefield-6', CHECKOUT_URLS.thefinals],
  ['/go/battlefield-6/', CHECKOUT_URLS.thefinals],
  ['/go/fortnite', CHECKOUT_URLS.thefinals],
  ['/go/fortnite/', CHECKOUT_URLS.thefinals],
  ['/go/skin-changer', CHECKOUT_URLS.thefinals],
  ['/go/skin-changer/', CHECKOUT_URLS.thefinals],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/ugc', CHECKOUT_URLS.thefinals],
  ['/go/ugc/', CHECKOUT_URLS.thefinals],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}
