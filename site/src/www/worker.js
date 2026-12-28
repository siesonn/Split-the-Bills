// Sends www.splitthebills.org to splitthebills.org, keeping the page asked for.
export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect('https://splitthebills.org' + url.pathname + url.search, 301);
  }
};
