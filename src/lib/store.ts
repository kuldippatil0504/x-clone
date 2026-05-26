import { create } from 'zustand';

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userHandle: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userHandle: string;
  userAvatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: Comment[];
  retweets: number;
  views: string;
  createdAt: string;
  isLiked: boolean;
}

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location: string;
  joinedDate: string;
  website: string;
  followers: string;
  following: string;
  cover: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

interface NexusStore {
  currentUser: User;
  users: Record<string, User>;
  posts: Post[];
  bookmarkedIds: string[];
  chats: Record<string, Message[]>; // userId -> message list
  followedUserIds: string[];
  
  addPost: (content: string, image?: string) => void;
  deletePost: (postId: string) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  loadMorePosts: () => void;
  
  toggleBookmark: (postId: string) => void;
  updateProfile: (updatedFields: Partial<User>) => void;
  sendMessage: (receiverId: string, text: string) => void;
  toggleFollow: (userId: string) => void;
}

const MOCK_USERS: Record<string, User> = {
  me: {
    id: 'me',
    name: 'Movie Buff',
    handle: '@moviebuff',
    avatar: '/avatar-me.svg',
    bio: 'Avid film watcher, reviewer, and popcorn enthusiast. 🎬🍿',
    location: 'Los Angeles, CA',
    joinedDate: 'January 2024',
    website: 'letterboxd.com/me',
    followers: '1,248',
    following: '482',
    cover: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1000&h=300&fit=crop&q=80',
  },
  elon: {
    id: 'elon',
    name: 'Christopher Nolan',
    handle: '@chrisnolan',
    avatar: '/avatar-elon.svg',
    bio: 'Director, Writer, Producer. Time is relative. IMAX believer.',
    location: 'London & LA',
    joinedDate: 'June 2009',
    website: 'syncopy.com',
    followers: '15.2M',
    following: '45',
    cover: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&h=300&fit=crop&q=80',
  },
  nextjs: {
    id: 'nextjs',
    name: 'Daily News Update',
    handle: '@dailynews',
    avatar: '/avatar-nextjs.svg',
    bio: 'Breaking news, global updates, and in-depth political coverage. Your source for truth.',
    location: 'Global',
    joinedDate: 'October 2016',
    website: 'dailynews.com',
    followers: '6.2M',
    following: '120',
    cover: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1000&h=300&fit=crop&q=80',
  },
  gvanrossum: {
    id: 'gvanrossum',
    name: 'Quentin Tarantino',
    handle: '@qtarantino',
    avatar: '/avatar-gvanrossum.svg',
    bio: 'Writer, Director. Cinema lover. 35mm film advocate.',
    location: 'Hollywood, CA',
    joinedDate: 'March 2010',
    website: 'newbeverlycinema.com',
    followers: '2.8M',
    following: '11',
    cover: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=1000&h=300&fit=crop&q=80',
  },
  vercel: {
    id: 'vercel',
    name: 'Box Office Mojo',
    handle: '@boxofficemojo',
    avatar: '/avatar-vercel.svg',
    bio: 'The ultimate source for box office tracking, release schedules, and cinema statistics.',
    location: 'Global',
    joinedDate: 'June 2015',
    website: 'boxofficemojo.com',
    followers: '4.5M',
    following: '88',
    cover: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1000&h=300&fit=crop&q=80',
  },
  devpro: {
    id: 'devpro',
    name: 'Rotten Tomatoes',
    handle: '@rottentomatoes',
    avatar: '/avatar-devpro.svg',
    bio: 'The Tomatometer is the most trusted measurement of quality for Movies & TV.',
    location: 'Los Angeles, TX',
    joinedDate: 'August 2020',
    website: 'rottentomatoes.com',
    followers: '8.5M',
    following: '290',
    cover: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1000&h=300&fit=crop&q=80',
  }
};

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    userId: 'elon',
    userName: MOCK_USERS.elon.name,
    userHandle: MOCK_USERS.elon.handle,
    userAvatar: MOCK_USERS.elon.avatar,
    content: 'Just finished the final script for the next project. Shooting entirely in 70mm IMAX again. The scale of this will be unprecedented. 🎬',
    likes: 45201,
    comments: [],
    retweets: 12000,
    views: '1.2M',
    createdAt: new Date().toISOString(),
    isLiked: false,
  },
  {
    id: '2',
    userId: 'nextjs',
    userName: MOCK_USERS.nextjs.name,
    userHandle: MOCK_USERS.nextjs.handle,
    userAvatar: MOCK_USERS.nextjs.avatar,
    content: 'BREAKING: Major global summit concludes with a historic climate agreement signed by over 150 nations. Target set for 2030 emissions reduction.',
    likes: 8500,
    comments: [
      {
        id: 'c1',
        userId: 'devpro',
        userName: MOCK_USERS.devpro.name,
        userHandle: MOCK_USERS.devpro.handle,
        userAvatar: MOCK_USERS.devpro.avatar,
        content: 'This will make a great documentary subject!',
        createdAt: new Date().toISOString(),
      }
    ],
    retweets: 2300,
    views: '450K',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    isLiked: true,
  },
  {
    id: '3',
    userId: 'gvanrossum',
    userName: MOCK_USERS.gvanrossum.name,
    userHandle: MOCK_USERS.gvanrossum.handle,
    userAvatar: MOCK_USERS.gvanrossum.avatar,
    content: 'The dialogue is what makes the scene. You can have all the explosions you want, but if the conversation at the diner table isn\'t riveting, you\'ve lost the audience.',
    likes: 9820,
    comments: [],
    retweets: 1450,
    views: '320K',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    isLiked: false,
  },
  {
    id: '4',
    userId: 'devpro',
    userName: MOCK_USERS.devpro.name,
    userHandle: MOCK_USERS.devpro.handle,
    userAvatar: MOCK_USERS.devpro.avatar,
    content: '"Dune: Part Two" officially crosses $500M at the global box office in its second weekend! Certified Fresh at 93% on the Tomatometer. 🍅🔥',
    likes: 1240,
    comments: [],
    retweets: 310,
    views: '45K',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
    isLiked: false,
  }
];

const INITIAL_CHATS: Record<string, Message[]> = {
  elon: [
    { id: 'm1', senderId: 'elon', text: 'Hey, did you see the test footage for the new IMAX cameras?', createdAt: new Date(Date.now() - 7200000).toISOString() },
    { id: 'm2', senderId: 'me', text: 'Yes, it looks absolutely incredible. The contrast is unbelievable.', createdAt: new Date(Date.now() - 3600000).toISOString() },
    { id: 'm3', senderId: 'elon', text: 'Thanks. Wait until you see the opening sequence.', createdAt: new Date(Date.now() - 1800000).toISOString() }
  ],
  vercel: [
    { id: 'v1', senderId: 'vercel', text: 'Hey, we noticed you frequently review blockbusters. Want early access to weekend estimates?', createdAt: new Date(Date.now() - 86400000).toISOString() },
    { id: 'v2', senderId: 'me', text: 'Absolutely! I would love to analyze the numbers.', createdAt: new Date(Date.now() - 80000000).toISOString() }
  ],
  gvanrossum: [
    { id: 'g1', senderId: 'gvanrossum', text: 'I heard you have a massive collection of 70s exploitation films.', createdAt: new Date(Date.now() - 172800000).toISOString() }
  ]
};

const MOCK_REPLIES: Record<string, string[]> = {
  elon: [
    "That sounds amazing! We should definitely film that.",
    "Fascinating. We are adding more practical effects to the sequence.",
    "Yes. Practical effects over CGI whenever possible.",
    "Very impressive. Next step is composing the score.",
    "Exactly. Theatrical experience is critical for the future of cinema."
  ],
  vercel: [
    "Wow, this feels extremely fast! The box office numbers are huge.",
    "Excellent! Let us feature this movie on our top 10 list.",
    "Awesome. We just updated our tracking estimates for the weekend.",
    "Make sure to check the international gross!"
  ],
  gvanrossum: [
    "Very interesting! It reminds me of a French New Wave film.",
    "Indeed. The dialogue is key.",
    "Make sure to watch it on 35mm film.",
    "We are focusing heavily on character development this year. Exciting times!"
  ],
  default: [
    "That is so cool! Thanks for sharing this.",
    "Wow! I am absolutely loving this. Very beautiful cinematography.",
    "Great review! Let's keep in touch.",
    "Interesting thoughts, let me think about it and get back to you soon."
  ]
};

export const useNexusStore = create<NexusStore>((set) => ({
  currentUser: MOCK_USERS.me,
  users: MOCK_USERS,
  posts: INITIAL_POSTS,
  bookmarkedIds: ['2'], // Mock '2' as bookmarked initially
  chats: INITIAL_CHATS,
  followedUserIds: [],
  
  addPost: (content, image) => set((state) => {
    const newPost: Post = {
      id: Math.random().toString(36).substring(2, 9),
      userId: state.currentUser.id,
      userName: state.currentUser.name,
      userHandle: state.currentUser.handle,
      userAvatar: state.currentUser.avatar,
      content,
      image,
      likes: 0,
      comments: [],
      retweets: 0,
      views: '1',
      createdAt: new Date().toISOString(),
      isLiked: false,
    };
    return {
      posts: [newPost, ...state.posts],
    };
  }),

  deletePost: (postId) => set((state) => ({
    posts: state.posts.filter((p) => p.id !== postId),
  })),

  toggleLike: (postId) => set((state) => ({
    posts: state.posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          isLiked: !p.isLiked,
          likes: p.isLiked ? p.likes - 1 : p.likes + 1,
        };
      }
      return p;
    }),
  })),

  addComment: (postId, content) => set((state) => ({
    posts: state.posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: Math.random().toString(36).substring(2, 9),
              userId: state.currentUser.id,
              userName: state.currentUser.name,
              userHandle: state.currentUser.handle,
              userAvatar: state.currentUser.avatar,
              content,
              createdAt: new Date().toISOString(),
            },
          ],
        };
      }
      return p;
    }),
  })),

  loadMorePosts: () => set((state) => {
    const dynamicUsers = [MOCK_USERS.elon, MOCK_USERS.nextjs, MOCK_USERS.devpro, MOCK_USERS.gvanrossum, MOCK_USERS.vercel];
    const newPosts = Array.from({ length: 3 }).map((_, i) => {
      const randomUser = dynamicUsers[Math.floor(Math.random() * dynamicUsers.length)];
      const index = state.posts.length + i + 1;
      return {
        id: `dynamic-${Date.now()}-${i}`,
        userId: randomUser.id,
        userName: randomUser.name,
        userHandle: randomUser.handle,
        userAvatar: randomUser.avatar,
        content: `This is dynamically generated infinite post #${index}. Loving the fast rendering of Nexus X! The developer experience here is absolutely outstanding. 🚀 #webdev`,
        likes: Math.floor(Math.random() * 500) + 10,
        comments: [],
        retweets: Math.floor(Math.random() * 150) + 5,
        views: `${(Math.random() * 20 + 1).toFixed(1)}K`,
        createdAt: new Date(Date.now() - (i + 1) * 3600000).toISOString(),
        isLiked: false,
      };
    });
    return { posts: [...state.posts, ...newPosts] };
  }),

  toggleBookmark: (postId) => set((state) => {
    const isBookmarked = state.bookmarkedIds.includes(postId);
    const newBookmarkedIds = isBookmarked
      ? state.bookmarkedIds.filter(id => id !== postId)
      : [...state.bookmarkedIds, postId];
    return { bookmarkedIds: newBookmarkedIds };
  }),

  updateProfile: (updatedFields) => set((state) => {
    const updatedUser = {
      ...state.currentUser,
      ...updatedFields,
    };
    
    // Update current user and update their records in the users dictionary
    const updatedUsers = {
      ...state.users,
      me: updatedUser,
    };

    // Update current user's profile info in all of their posts
    const updatedPosts = state.posts.map(post => {
      if (post.userId === 'me') {
        return {
          ...post,
          userName: updatedUser.name,
          userAvatar: updatedUser.avatar,
          userHandle: updatedUser.handle,
        };
      }
      return post;
    });

    return {
      currentUser: updatedUser,
      users: updatedUsers,
      posts: updatedPosts
    };
  }),

  sendMessage: (receiverId, text) => {
    // 1. Add user message
    const messageId = Math.random().toString(36).substring(2, 9);
    const userMsg: Message = {
      id: messageId,
      senderId: 'me',
      text,
      createdAt: new Date().toISOString()
    };

    set((state) => {
      const activeChat = state.chats[receiverId] || [];
      return {
        chats: {
          ...state.chats,
          [receiverId]: [...activeChat, userMsg]
        }
      };
    });

    // 2. Trigger auto reply mock response after 1.5 seconds
    setTimeout(() => {
      const repliesList = MOCK_REPLIES[receiverId] || MOCK_REPLIES.default;
      const randomReplyText = repliesList[Math.floor(Math.random() * repliesList.length)];
      
      const replyMsg: Message = {
        id: Math.random().toString(36).substring(2, 9),
        senderId: receiverId,
        text: randomReplyText,
        createdAt: new Date().toISOString()
      };

      set((state) => {
        const activeChat = state.chats[receiverId] || [];
        return {
          chats: {
            ...state.chats,
            [receiverId]: [...activeChat, replyMsg]
          }
        };
      });
    }, 1500);
  },

  toggleFollow: (userId) => set((state) => {
    const isFollowing = state.followedUserIds.includes(userId);
    const newFollowedUserIds = isFollowing
      ? state.followedUserIds.filter(id => id !== userId)
      : [...state.followedUserIds, userId];

    const updatedUsers = { ...state.users };
    
    // Dynamically update target user's followers string
    if (updatedUsers[userId]) {
      const user = updatedUsers[userId];
      let followersNum = 0;
      if (user.followers.endsWith('M')) {
        followersNum = parseFloat(user.followers) * 1000000;
      } else if (user.followers.endsWith('K')) {
        followersNum = parseFloat(user.followers) * 1000;
      } else {
        followersNum = parseInt(user.followers.replace(/,/g, '')) || 0;
      }
      
      followersNum = isFollowing ? followersNum - 1 : followersNum + 1;
      
      let newFollowersStr = '';
      if (followersNum >= 1000000) {
        newFollowersStr = (followersNum / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
      } else if (followersNum >= 1000) {
        newFollowersStr = (followersNum / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
      } else {
        newFollowersStr = followersNum.toLocaleString();
      }
      
      updatedUsers[userId] = {
        ...user,
        followers: newFollowersStr
      };
    }

    // Dynamically update currentUser's following string
    const curFollowingNum = parseInt(state.currentUser.following.replace(/,/g, '')) || 0;
    const newFollowingNum = isFollowing ? curFollowingNum - 1 : curFollowingNum + 1;
    const updatedCurrentUser = {
      ...state.currentUser,
      following: newFollowingNum.toLocaleString()
    };
    updatedUsers.me = updatedCurrentUser;

    return {
      followedUserIds: newFollowedUserIds,
      users: updatedUsers,
      currentUser: updatedCurrentUser
    };
  })
}));
