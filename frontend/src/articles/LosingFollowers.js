import Link from 'next/link';

export default function LosingFollowers() {
  return (
    <>
      <p>You had 503 followers when you went to bed. This morning you’ve got 499. You scroll back to the last thing you posted and wonder whether the joke about the office coffee machine landed badly.</p>
      <p>Leave the post up for a minute. Four fewer followers doesn’t mean four people read it and decided to leave. In fact, you can’t even tell from those two numbers how many people unfollowed you.</p>

      <h2>Did more people leave, or did fewer people arrive?</h2>
      <p>Say you’ve been keeping track for a fortnight. Here’s one way you could end up back below 500.</p>
      <table>
        <caption>Two weeks of example follower changes</caption>
        <thead>
          <tr><th scope="col">Week</th><th scope="col">Gained</th><th scope="col">Lost</th><th scope="col">Total</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Last week</th><td>12</td><td>6</td><td>497 → 503</td></tr>
          <tr><th scope="row">This week</th><td>2</td><td>6</td><td>503 → 499</td></tr>
        </tbody>
      </table>
      <p>You lost six followers each week. The whole difference came from new people finding you. Last week you picked up twelve followers. This week you picked up two.</p>
      <p>That changes the question quite a bit. What happened last week that brought in those extra followers? Maybe somebody reposted your photo of a flooded train station while half the city was trying to get home. You wouldn’t expect that to happen every Tuesday.</p>

      <h2>Look at what happened just before the dip</h2>
      <p>If you gained a lot of followers in one afternoon, go back a little further than that afternoon. Compare today’s count with the week before the jump. You might be down from your busiest day and still well ahead of where you started.</p>
      <p>One possible explanation is a <a href="https://bsky.social/about/blog/06-26-2024-starter-packs">starter pack</a>. People can follow a whole group of recommended accounts together. A few days later, once they’ve had a chance to read everyone’s posts, they may decide to trim that list.</p>
      <p>You can <Link href="/en/guides/starter-packs-youre-in-bluesky">see which packs include your account</Link>. Treat that as a clue. There’s no way to tell from the list whether a particular person followed you through a pack or simply liked something you wrote.</p>

      <h2>What if you recognise a name on the list?</h2>
      <p>Refresh your account in Bluesky Tracker, then tap <strong>They unfollowed</strong> in the <strong>Network</strong> tab. The <Link href="/en/guides/see-who-unfollowed-you-bluesky">unfollowers guide</Link> shows where to find recent changes and the history the app has available.</p>
      <p>If you only started tracking today, you may have a gap in your history. Say you first refreshed the app at breakfast, after the count fell. That first list gives you a starting point for future comparisons. It can’t show you who was there when you went to bed.</p>
      <p>Look at the account status before drawing conclusions. A deleted account can turn up here too. A profile may also be unavailable because it was deactivated or suspended. If you see <strong>Account Deleted</strong>, you have very little reason to think your coffee joke had anything to do with it.</p>
      <p>There’s another easy mix-up. The list of <Link href="/en/guides/who-doesnt-follow-back-bluesky">people who don’t follow you back</Link> includes accounts that may never have followed you in the first place. It won’t tell you who left overnight.</p>

      <h2>When it’s worth changing something</h2>
      <p>A few quieter weeks in a row are worth a closer look. Compare similar stretches of time in your weekly reports. If new follows have slowed, think about where you used to meet people. Did a favourite feed go quiet? Have you been posting links and then closing the app before anyone replies?</p>
      <p>If more people really are leaving, read your last ten posts together. Imagine someone followed you for weekend recipes and the last eight posts were live updates from a football match. You might love both subjects. Some readers probably only came for the food.</p>
      <p>You get to decide whether that matters. If you’re happy talking about football, keep going. If you miss the conversations about cooking, try posting a recipe again and see who turns up. Changing one thing at a time makes it easier to work out what helped.</p>
      <p>And if you’re still thinking about that 499, ask yourself what you’d have done this morning if the number had gone from 507 to 503 instead. It’s the same drop. Crossing a round number just makes it harder to ignore.</p>
    </>
  );
}
