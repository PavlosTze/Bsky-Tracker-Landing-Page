import Link from 'next/link';

export default function Engagement() {
  return (
    <>
      <p>Your photo of a crooked bookshelf gets 40 likes. The next morning you post a photo of the tiny screw that came loose, ask how to fix it and get six replies. One of them saves you a trip to the hardware store.</p>
      <p>Which post did better? You could make a decent case for the screw.</p>
      <p>An engagement rate gives you a way to compare how much activity your posts attracted, even as your following changes. It helps to decide what you wanted people to do before you start adding things up.</p>
      <h2>A formula you can use on Bluesky</h2>
      <p>For a single post, take the likes, replies, reposts and quotes you can see. Add them together, divide by the number of followers you had when you posted, then multiply by 100. That gives you an engagement rate based on followers.</p>
      <blockquote>Engagement rate = (likes + replies + reposts + quotes) ÷ followers × 100</blockquote>
      <p>Say you had 800 followers when you posted the bookshelf. You check both posts a day after each went up. Here’s what the numbers might look like.</p>
      <table>
        <caption>Two posts, each measured after 24 hours</caption>
        <thead><tr><th scope="col">Activity</th><th scope="col">Shelf</th><th scope="col">Screw</th></tr></thead>
        <tbody>
          <tr><th scope="row">Likes</th><td>40</td><td>8</td></tr>
          <tr><th scope="row">Replies</th><td>2</td><td>6</td></tr>
          <tr><th scope="row">Reposts</th><td>5</td><td>1</td></tr>
          <tr><th scope="row">Quotes</th><td>1</td><td>1</td></tr>
          <tr><th scope="row">Total</th><td>48</td><td>16</td></tr>
          <tr><th scope="row">Rate</th><td>6%</td><td>2%</td></tr>
        </tbody>
      </table>
      <p>For the shelf, 48 divided by 800 is 0.06. Multiply by 100 and you get 6%. The screw earned a third as many interactions, but three times as many replies. If you’re after advice, that last number is probably the one you care about.</p>
      <h2>Did 6% of your followers interact?</h2>
      <p>You can’t tell. One person can like the photo, repost it and reply, giving you three interactions. Someone who doesn’t follow you can see a friend’s repost and join in too. And plenty of your followers might never have seen the shelf.</p>
      <p>That’s why you can get a figure over 100% on a small account. If you have ten followers and get twelve interactions, the result is 120%. With zero followers the calculation is undefined. Stick with the counts until you have a denominator.</p>
      <p>Some dashboards divide by impressions instead. That answers a different question about activity per display. Check which numbers go into a rate before comparing yours with somebody else’s.</p>
      <p>Curious whether the same people keep joining the conversation? See how to <Link href="/en/guides/who-engages-with-you-bluesky">find who engages with you most on Bluesky</Link> and sort by replies.</p>
      <h2>What counts as a good rate?</h2>
      <p>Start with your own last ten comparable posts. Pick a consistent age for each one, say 24 hours. If you didn’t record those figures at the time, start with the next ten. Comparing a month’s worth of replies with an hour’s worth gives the older post quite a head start.</p>
      <p>Put the rates in order from lowest to highest. With ten posts, take the average of the fifth and sixth numbers. That’s your median. One unusually popular photo won’t pull it up the way it could pull up an average.</p>
      <p>You can use Bluesky Tracker’s post analytics to check individual counts. Keep a note of your follower total when you publish, especially if it’s changing quickly. Using today’s much larger following to judge last year’s posts can make them look unfairly quiet.</p>
      <p>For a weekly figure, you can also average the rates for the posts you published that week. If you had three posts at 6%, 2% and 4%, the average would be 4%. Adding them up and reporting 12% would make a busy week look better just because you posted more often.</p>
      <h2>Try changing the question</h2>
      <p>Suppose you’re sharing another repair next weekend. Instead of asking “Any thoughts?”, take a close photo of the stripped screw head and ask, “Would you try a rubber band here, or am I going to need a drill?”</p>
      <p>Give it the same amount of time as your earlier posts. Count the replies, then read them. Did anyone ask for a different angle? Did two people suggest the same fix? There’s your next post. Show what happened when you tried it.</p>
      <p>And if the shelf is still standing a week later, the person who suggested the fix might appreciate a photo.</p>
    </>
  );
}
