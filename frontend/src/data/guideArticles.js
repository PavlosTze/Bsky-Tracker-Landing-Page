import network from '../assets/en/1.webp';
import {getImageSrc} from '../lib/images';
import {guideArticleTranslations} from './guideArticleTranslations';

export const guideArticles = {
  'who-engages-with-you-bluesky': {
    slug: 'who-engages-with-you-bluesky',
    datePublished: '2026-12-31',
    title: 'How to See Who Engages With You the Most on Bluesky',
    heroTitleStart: 'How to See',
    heroTitleAccent: 'Who Engages With You the Most',
    heroTitleEnd: 'on Bluesky',
    description: 'See who likes, replies to, reposts and quotes your Bluesky posts most often. Find regulars you haven’t followed yet and protect connections from bulk unfollows.',
    eyebrow: 'Bluesky engagement',
    icon: 'message-circle-heart',
    showFreeBadge: false,
    quickAnswer: 'In Bluesky Tracker, open Network and tap “Who engages with you”. Choose 7, 30 or 90 days and leave “Sort By” on “Most interactions” to see who appears at the top.',
    steps: [
      {
        title: 'See who keeps coming back',
        description: 'On the Network tab, look for “Who engages with you” beside “Follow each other”. The list opens with the last 7 days. Each person’s row shows their likes, replies, reposts and quotes, plus the date of their last interaction.',
        image: getImageSrc(network),
        imageAlt: 'Bluesky Tracker’s Network tab with Who engages with you to the right of Follow each other',
        caption: 'Try 30 or 90 days and compare the names at the top. The longer periods include this week, so look for familiar names rather than comparing raw totals.',
      },
      {
        title: 'Find the people who reply most often',
        description: 'The screenshot shows 30 days sorted by likes. The first two people each gave two likes, but only the second replied. To see just the people who replied, choose “Replies” under “Interaction”. Then set “Sort By” to “Replies” to put the most frequent responders first.',
        image: '/guides/who-engages-you.webp',
        imageAlt: 'Bluesky Tracker showing 30 days of activity from 79 people, with the Interaction filter beside Sort By · Likes',
        caption: 'You can do the same for likes, reposts or quotes. Choose “Most recent” to see who interacted last.',
      },
      {
        title: 'Find people you don’t follow yet',
        description: 'Keep the replies filter on and choose “People you don’t follow” under “Relationship”. Tap a name to open their profile. If you’d like to see their posts in your feed, follow them from the list.',
      },
      {
        title: 'Keep people you follow out of bulk unfollows',
        description: 'Set “Interaction” back to “All” and choose “Following without unfollow protection” under “Relationship”. Long-press a name, select the accounts you want to keep and open the menu. Choose the whitelist option that skips “Unfollow All”, review your selection and confirm.',
      },
    ],
    note: {
      title: 'Why are there more interactions than people?',
      text: 'If one person likes and replies to the same post, that’s two interactions from one person. Counts reflect the activity available to the app, so older interactions may be missing.',
      article: 'bluesky-engagement-rate',
      linkText: 'How to calculate your Bluesky engagement rate',
    },
    keywords: ['who engages with me on Bluesky', 'who likes my Bluesky posts the most', 'Bluesky engagement tracker', 'most active Bluesky followers'],
  },
  'see-who-unfollowed-you-bluesky': {
    slug: 'see-who-unfollowed-you-bluesky',
    title: 'How to See Who Unfollowed You on Bluesky',
    heroTitleStart: 'How to See',
    heroTitleAccent: 'Who Unfollowed You',
    heroTitleEnd: 'on Bluesky',
    description: 'See recent and past Bluesky unfollowers with Bluesky Tracker, and understand what the results mean.',
    eyebrow: 'Follower tracking',
    icon: 'user-minus',
    quickAnswer: 'Open the Network tab in the app and tap “They unfollowed” Use New for recent changes or All for the available history.',
    steps: [
      {
        title: 'Open your Network overview',
        description: 'Refresh your account data, then find the “They unfollowed” card on the Network tab.',
        image: '/guides/network-overview.webp',
        imageAlt: 'Bsky Tracker Network tab showing the They unfollowed card',
      },
      {
        title: 'Review your unfollowers',
        description: 'Tap the card to open the list. New shows the latest changes, while All shows the history available to the app.',
        image: '/guides/unfollowers-list.png',
        imageAlt: 'They unfollowed list in Bsky Tracker with New and All tabs',
      },
    ],
    note: {
      title: 'Keep the result in context',
      text: 'Deleted or unavailable accounts can also appear in this list, so an entry does not always mean that someone deliberately unfollowed you. Results depend on the account history available to the app.',
    },
    keywords: ['who unfollowed me on Bluesky', 'Bluesky unfollowers', 'track Bluesky unfollowers', 'Bluesky follower tracker'],
  },
  'who-doesnt-follow-back-bluesky': {
    slug: 'who-doesnt-follow-back-bluesky',
    title: 'How to Find Who Doesn’t Follow You Back on Bluesky',
    heroTitleStart: 'How to Find',
    heroTitleAccent: 'Who Doesn’t Follow You Back',
    heroTitleEnd: 'on Bluesky',
    description: 'Find the Bluesky accounts you follow that do not currently follow you back.',
    eyebrow: 'Network management',
    icon: 'users',
    quickAnswer: 'In Bluesky Tracker, open the Network tab and select “They don’t follow you back” to see the current list.',
    steps: [
      {
        title: 'Choose the non-follow-back list',
        description: 'From the Network tab, tap “They don’t follow you back.”',
        image: '/guides/network-overview.webp',
        imageAlt: 'Bsky Tracker Network tab showing the They do not follow you back card',
      },
      {
        title: 'Review the accounts',
        description: 'Open profiles individually, use Advanced Filters to narrow the list, or long-press an account to start selecting multiple users.',
        image: '/guides/non-followers-list.webp',
        imageAlt: 'List of Bluesky accounts that do not follow the user back',
      },
    ],
    note: {
      title: 'This is a current relationship check',
      text: 'This list shows who does not follow you back now. It does not by itself mean that an account previously followed and then unfollowed you.',
    },
    keywords: ['who does not follow me back on Bluesky', 'Bluesky non followers', 'Bluesky follow back checker', 'Bluesky following manager'],
  },
  'bulk-unfollow-bluesky': {
    slug: 'bulk-unfollow-bluesky',
    title: 'How to Unfollow Multiple Accounts on Bluesky',
    heroTitleStart: 'How to',
    heroTitleAccent: 'Unfollow Multiple Accounts',
    heroTitleEnd: 'on Bluesky',
    description: 'Select and unfollow multiple Bluesky accounts in one guided action with Bluesky Tracker.',
    eyebrow: 'Bulk actions',
    icon: 'list-checks',
    quickAnswer: 'Long-press an account in a supported user list, select the accounts you want, then open the menu and choose “Unfollow Selected.”',
    steps: [
      {
        title: 'Select the accounts',
        description: 'Open a user list and long-press one account to enter selection mode. Select more accounts or use Select All.',
        image: '/guides/bulk-unfollow-selection.png',
        imageAlt: 'Multiple Bluesky accounts selected with the Unfollow Selected action visible',
      },
      {
        title: 'Run the bulk action',
        description: 'Choose “Unfollow Selected,” review the confirmation, and let the action finish before leaving the screen.',
        image: '/guides/bulk-unfollow-success.png',
        imageAlt: 'Bsky Tracker confirmation that selected accounts were unfollowed successfully',
      },
    ],
    note: {
      title: 'Review before confirming',
      text: 'Bulk actions change several relationships at once. Check the selected accounts carefully and use the whitelist options for anyone you want to protect from future bulk actions.',
    },
    keywords: ['bulk unfollow Bluesky', 'unfollow multiple accounts Bluesky', 'mass unfollow Bluesky', 'manage Bluesky following'],
  },
  'find-inactive-accounts-bluesky': {
    slug: 'find-inactive-accounts-bluesky',
    title: 'How to Find Inactive Accounts on Bluesky',
    heroTitleStart: 'How to Find',
    heroTitleAccent: 'Inactive Accounts',
    heroTitleEnd: 'on Bluesky',
    description: 'Use activity-date filters to find Bluesky accounts that have not posted recently.',
    eyebrow: 'Advanced filters',
    icon: 'filter',
    quickAnswer: 'Open Advanced Filters from a follower or following list, enable Last Post Date, and choose a Before date that matches your definition of inactive.',
    steps: [
      {
        title: 'Open Advanced Filters',
        description: 'Open the followers, following, or another supported user list and tap Advanced Filters.',
        image: '/guides/advanced-filters.webp',
        imageAlt: 'Advanced User Filters screen in Bluesky Tracker',
      },
      {
        title: 'Set an activity cutoff',
        description: 'Enable Last Post Date and set Before to your chosen cutoff. You can also add Last Like Date when you want a broader activity check, then tap Apply Filters.',
        image: '/guides/inactive-account-filters.png',
        imageAlt: 'Activity and Timeline filters for last post and last like dates in Bluesky Tracker',
        caption: 'The date controls are shown here. For inactive accounts, use “Before” with your chosen cutoff date.',
      },
    ],
    note: {
      title: 'You decide what inactive means',
      text: 'Bluesky does not provide a universal inactive status. A quiet account may still be used for reading, so review the filtered results before unfollowing anyone.',
    },
    keywords: ['find inactive Bluesky accounts', 'inactive Bluesky followers', 'clean Bluesky following list', 'Bluesky activity filter'],
  },
  'see-who-blocked-you-bluesky': {
    slug: 'see-who-blocked-you-bluesky',
    title: 'How to See Who Blocked You on Bluesky',
    heroTitleStart: 'How to See',
    heroTitleAccent: 'Who Blocked You',
    heroTitleEnd: 'on Bluesky',
    description: 'Open the Blocked by list in Bluesky Tracker to review available Bluesky block records.',
    eyebrow: 'Block management',
    icon: 'shield',
    quickAnswer: 'Open the Network tab in the app and tap “Blocked by” to see the block records available for your account.',
    steps: [
      {
        title: 'Open the Blocked by section',
        description: 'Refresh the Network tab, then tap the “Blocked by” card.',
        image: '/guides/network-overview.webp',
        imageAlt: 'Bsky Tracker Network tab showing the Blocked by card',
      },
      {
        title: 'Review the available records',
        description: 'The list shows the accounts found by the tracker and the date associated with each available record.',
        image: '/guides/blocked-by-list.png',
        imageAlt: 'Blocked by list in Bluesky Tracker showing accounts and dates',
      },
    ],
    note: {
      title: 'Availability can change',
      text: 'Blocked-by information depends on the public data sources available to the app. Results may be incomplete or delayed and should be treated as an informational view, not a guaranteed lifetime record.',
    },
    keywords: ['who blocked me on Bluesky', 'see Bluesky blocks', 'Bluesky blocked by list', 'Bluesky block tracker'],
  },
  'starter-packs-youre-in-bluesky': {
    slug: 'starter-packs-youre-in-bluesky',
    title: 'How to See Which Starter Packs You’re In on Bluesky',
    description: 'Find the Bluesky starter packs that feature your account and see who created each one.',
    datePublished: '2026-12-22',
    heroTitleStart: 'How to See Which',
    heroTitleAccent: 'Starter Packs You’re In',
    heroTitleEnd: 'on Bluesky',
    eyebrow: 'Starter packs',
    icon: 'package',
    quickAnswer: 'In Bluesky Tracker, open Lists and tap “Starter Packs In” to see which packs feature your account.',
    steps: [
      {
        title: 'Open the Lists tab',
        description: 'Tap Lists at the bottom of the home screen. The number above “Starter Packs In” shows how many packs the app found.',
        image: '/guides/lists-cards.webp',
        imageAlt: 'Lists tab with Starter Packs In on the left and Lists Blocked By on the right',
      },
      {
        title: 'See who created each pack',
        description: 'Tap “Starter Packs In” and look for the creator under each pack. Tap a pack to open it in Bluesky, or tap the question mark for help.',
        image: '/guides/starter-packs-in.webp',
        imageAlt: 'Starter Packs In help panel explaining how starter packs feature your account',
      },
    ],
    note: {
      title: 'Did a starter pack bring you new followers?',
      text: 'A pack can help people discover your profile. The list shows where you’re featured, but it can’t tell you which pack led to a particular follow.',
    },
    keywords: ['Bluesky starter packs I’m in', 'find my Bluesky starter packs', 'Bluesky starter pack membership'],
  },
  'moderation-lists-youre-on-bluesky': {
    slug: 'moderation-lists-youre-on-bluesky',
    title: 'How to See Which Bluesky Moderation Lists You’re On',
    description: 'Check which Bluesky moderation lists include you and what that means for your account.',
    datePublished: '2026-12-22',
    heroTitleStart: 'How to See Which',
    heroTitleAccent: 'Bluesky Moderation Lists',
    heroTitleEnd: 'You’re On',
    eyebrow: 'Moderation lists',
    icon: 'shield',
    quickAnswer: 'In Bluesky Tracker, open Lists and tap “Lists Blocked By” to see moderation lists that include your account.',
    steps: [
      {
        title: 'Find “Lists Blocked By”',
        description: 'Tap Lists at the bottom of the home screen. Choose the top-right card. “Lists You’re Blocking” shows the lists you use yourself.',
        image: '/guides/lists-cards.webp',
        imageAlt: 'Lists Blocked By card to the right of Starter Packs In on the Lists tab',
      },
      {
        title: 'Review a list',
        description: 'Check the list name, description and creator. Tap the list to open it in Bluesky, or tap the question mark to see how membership affects you.',
        image: '/guides/lists-blocked-by.webp',
        imageAlt: 'Lists Blocked By help panel explaining how subscribers can mute or block list members',
      },
    ],
    note: {
      title: 'Does being on a list mean you’re blocked?',
      text: 'People who subscribe to a moderation list can use it to mute or block its members. Seeing your account on a list doesn’t tell you who has blocked you.',
    },
    keywords: ['Bluesky moderation lists', 'what Bluesky lists am I on', 'Bluesky block lists'],
  },
  'previous-usernames-bluesky': {
    slug: 'previous-usernames-bluesky',
    title: 'How to See Someone’s Previous Usernames on Bluesky',
    description: 'Look up a Bluesky account’s previous handles and see when each one was used.',
    datePublished: '2026-12-22',
    heroTitleStart: 'How to See Someone’s',
    heroTitleAccent: 'Previous Usernames',
    heroTitleEnd: 'on Bluesky',
    eyebrow: 'Handle history',
    icon: 'at-sign',
    quickAnswer: 'Open the person’s profile in Bluesky Tracker and tap the clock in the top toolbar to see their Handle History.',
    steps: [
      {
        title: 'Find the profile',
        description: 'Tap the search icon on the home screen, enter a name or current handle, then tap the matching account.',
        image: '/guides/profile-toolbar.webp',
        imageAlt: 'Bluesky Tracker profile with the handle history clock beside the external link in the top toolbar',
      },
      {
        title: 'Read the handle history',
        description: 'Tap the clock in the top toolbar. The current handle appears in bold at the top, followed by any previous handles and their dates.',
        image: '/guides/handle-history-panel.webp',
        imageAlt: 'Handle History showing blueskytracker.app above the earlier handle bluesky-tracker.bsky.social',
      },
    ],
    note: {
      title: 'Handles and display names are different',
      text: 'The handle is the username after the @ symbol. Handle History doesn’t track changes to the display name. The toolbar clock only appears when history is available.',
    },
    keywords: ['Bluesky handle history', 'previous Bluesky usernames', 'Bluesky username changes'],
  },
  'when-someone-followed-you-bluesky': {
    slug: 'when-someone-followed-you-bluesky',
    title: 'How to See When Someone Followed You on Bluesky',
    description: 'Find the date someone followed you and compare it with the date you followed them.',
    datePublished: '2026-12-22',
    heroTitleStart: 'How to See',
    heroTitleAccent: 'When Someone Followed You',
    heroTitleEnd: 'on Bluesky',
    eyebrow: 'Relationship history',
    icon: 'calendar',
    quickAnswer: 'Open a follower’s profile in Bluesky Tracker. Tap the clock beside the relationship badge and look for “They followed you on”.',
    steps: [
      {
        title: 'Find the clock beside the badge',
        description: 'From Network, tap Followers and open the person’s profile. Tap the clock beside the badge below their handle. The toolbar clock opens Handle History.',
        image: '/guides/relationship-button.webp',
        imageAlt: 'Relationship history clock next to the blue Follow each other badge',
      },
      {
        title: 'Read the follow date',
        description: 'In Relationship History, “They followed you on” gives their follow date. If you also follow them, compare it with “You followed on” to see who followed first.',
        image: '/guides/relationship-history.webp',
        imageAlt: 'Relationship History showing separate dates for You followed on and They followed you on',
      },
    ],
    note: {
      title: 'What if a date is missing?',
      text: 'Each date appears only when the app has that follow record. If neither date is available, the clock beside the badge won’t appear.',
    },
    keywords: ['when someone followed me on Bluesky', 'Bluesky follow date', 'Bluesky relationship history'],
  },
};

export const guideSlugs = Object.keys(guideArticles);

export function getGuideArticle(slug, locale = 'en') {
  if (!Object.hasOwn(guideArticles, slug)) return undefined;
  const guide = guideArticles[slug];
  if (locale === 'en') return guide;
  const translation = guideArticleTranslations[locale]?.[slug];

  if (!translation) return undefined;

  return {
    ...guide,
    ...translation,
    steps: guide.steps.map((step, index) => ({...step, ...translation.steps[index]})),
    note: {...guide.note, ...translation.note},
  };
}
