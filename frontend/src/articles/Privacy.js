import Link from 'next/link';

export default function Privacy() {
  return (
    <>
      <p>You’re on the train home when a post catches your eye. A company down the road is hiring for exactly the job you want. You’ve got one stop left, so you tap the heart to find it later. Then you remember your boss follows you.</p>
      <p>Can they see that like? Yes. Would a bookmark have worked better? Also yes.</p>
      <p>The awkward bit about Bluesky privacy is that you can’t always tell what’s public by looking at your own profile. Take likes. Even if you can’t find a tab showing everything a colleague has liked, you can still come across their name in the likes on a particular post.</p>
      <table>
        <caption>Who can see what on Bluesky?</caption>
        <thead><tr><th scope="col">Activity</th><th scope="col">What others can see</th></tr></thead>
        <tbody>
          <tr><th scope="row">Posts and replies</th><td>Public, even in a quiet thread</td></tr>
          <tr><th scope="row">Likes and reposts</th><td>Public, with your account attached</td></tr>
          <tr><th scope="row">Follows</th><td>Who follows whom is public</td></tr>
          <tr><th scope="row">Blocking an account</th><td>The block itself is public</td></tr>
          <tr><th scope="row">Muting an account</th><td>Your mute is private</td></tr>
          <tr><th scope="row">Bookmarks</th><td>Your saved posts are private</td></tr>
          <tr><th scope="row">Profile visits</th><td>No visitor list for the profile owner</td></tr>
        </tbody>
      </table>
      <h2>When you just want to save something</h2>
      <p>Tap the bookmark icon on the job listing. You can come back to it after dinner, and your name won’t appear in the likes just because you saved it. <a href="https://techcrunch.com/2025/09/08/bluesky-adds-private-bookmarks/">Bluesky introduced private bookmarks</a> for precisely the sort of thing you’d like to keep handy without announcing an interest in it.</p>
      <p>If you’ve already liked the post, tapping the heart again will undo the like. That won’t rewind someone else’s afternoon. The author might already have seen a notification, and a colleague might have read the list of likes.</p>
      <p>One more wrinkle with the job hunt. Following the company is public too. If you only need the application deadline, saving the post might be all you need.</p>
      <h2>A mute and a block leave different traces</h2>
      <p>Say a friend is following a tennis final that you’re planning to watch later. You can mute their account for the afternoon. They won’t get a notice about it, and other people can’t look up your personal list of muted accounts. Remember to unmute them once you’ve watched the match.</p>
      <p>Blocking changes how the two accounts can interact. It also creates a public record. That’s how a tool can <Link href="/en/guides/see-who-blocked-you-bluesky">show you who blocked you</Link> even if you never received a notification about it.</p>
      <p>What about lists? Imagine somebody makes a moderation list called “Live sports spoilers”. The list and the accounts on it can be public while your choice to use it for muting stays private. Finding yourself <Link href="/en/guides/moderation-lists-youre-on-bluesky">on a moderation list</Link> tells you who put the list together. It doesn’t give you the names of everyone using it to mute you.</p>
      <h2>Can someone tell you looked at their profile?</h2>
      <p>You can read through a former colleague’s posts without turning up on a list of profile visitors. If you like a photo from three years ago while scrolling, though, that like is visible. You’ve probably had that particular sinking feeling on another app.</p>
      <p>The distinction matters when you’re on the other side of it, too. Someone who likes three of your posts might have found them in a feed. You can’t tell whether they ever opened your profile, let alone how long they stayed.</p>
      <h2>How can another app see so much?</h2>
      <p>Bluesky’s <a href="https://bsky.social/about/support/privacy-policy">privacy policy</a> lists the parts of your account that are public. Other apps can read that information and arrange it differently. For instance, an app can compare two public follower lists taken a week apart and show you which names disappeared.</p>
      <p>That comparison doesn’t require access to your saved posts. An app that helps you search your own bookmarks, on the other hand, needs access to them through your account. Before connecting a service, check what it requests and whether you’d expect it to need that information.</p>
      <h2>Before you reply</h2>
      <p>A conversation can feel private when it’s just you and one other person trading replies late at night. It’s still a public thread. If the recruiter asks when you’re free for a call, move the conversation somewhere private before handing over your phone number.</p>
      <p>And if you’re unsure about a particular setting, <a href="https://bsky.social/about/blog/5-19-2023-user-faq">Bluesky’s FAQ</a> is a useful place to check. For that job listing, the quick answer is simple. Tap the bookmark and get off at your stop.</p>
    </>
  );
}
