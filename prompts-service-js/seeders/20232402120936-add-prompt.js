module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'prompt',
      [
        {
          old_sequential_id: 1196,
          prompt_question: 'What were some crazy college parties you attended?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?fm=jpg&ixlib=rb-1.2.1&q=80&w=1080',
          old_category: 'College',
          priority: 'P3',
        },
        {
          old_sequential_id: 1202,
          prompt_question:
            'If you could go back in time, what wisdom would you give your younger self?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=765&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 1262,
          prompt_question: 'What happened on your 21st birthday?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1512557312158-854f26d79678?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 1978,
          prompt_question: 'Write about a memorable summer from your childhood',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1472586662442-3eec04b9dbda?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1174&q=80',
          old_category: 'Growing Up',
          priority: 'P1',
        },
        {
          old_sequential_id: 1980,
          prompt_question: 'Who has been a great inspiration to you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1558541966-d1071f7329bd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=3133&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          old_sequential_id: 1981,
          prompt_question: 'What does your role model mean to you?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1510022079733-8b58aca7c4a9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=765&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 1983,
          prompt_question: 'What is the story behind your first kiss?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1523126641684-35c7e18ee0df?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=755&q=80',
          old_category: 'Love/Marriage',
          priority: 'P3',
        },
        {
          old_sequential_id: 1984,
          prompt_question:
            'What did you do on your very first date with your spouse?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1601758004484-733647916908?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Love/Marriage',
          priority: 'P1',
        },
        {
          old_sequential_id: 1985,
          prompt_question:
            'What embarrassing incident do you look back on and laugh about?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1583496597549-0fd8b25e34e2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          old_sequential_id: 1986,
          prompt_question: "What is something you've done that frightened you?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1597806902117-736537e643cc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          old_sequential_id: 1988,
          prompt_question: 'What are some of your favorite family memories?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1596510914965-9ae08acae566?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=749&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 1989,
          prompt_question:
            'If you could go back and change one thing in your life, what would it be?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1609643242182-7e85dfad9037?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2232&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 1992,
          prompt_question:
            'What was a tough obstacle in your life that you overcame?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1522866348293-55be2c6caa1f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 1993,
          prompt_question:
            'What was some of the best advice that you have ever received?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 1994,
          prompt_question: "Write about some special vacations you've gone on",
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1589705149724-1379ec03e196?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'Travel',
          priority: 'P1',
        },
        {
          old_sequential_id: 1996,
          prompt_question:
            "What was some valuable advice you've gotten from a family member?",
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1464998857633-50e59fbf2fe6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 1997,
          prompt_question:
            'What were some of your favorite pastimes in college?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'College',
          priority: 'P2',
        },
        {
          old_sequential_id: 1998,
          prompt_question: 'What are some fond memories from childhood?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1597113117918-eb40fe0b84e7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 2000,
          prompt_question: 'What historical events do you remember?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1540908390241-82158ab62887?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Historical Events',
          priority: 'P3',
        },
        {
          old_sequential_id: 2001,
          prompt_question: 'Who is the oldest relative you remember?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1523820843652-f6b30d535239?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1208&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 2002,
          prompt_question:
            'If your life story was a movie, what would be the title?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1159&q=80',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 2003,
          prompt_question: 'Who or what always makes you smile?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1544507888-56d73eb6046e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2338&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 2004,
          prompt_question: 'Write about the last time you tried something new',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1608019527897-238a401a7b7c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 2005,
          prompt_question:
            "Describe the last time you traveled somewhere you'd never been before",
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Travel',
          priority: 'P1',
        },
        {
          old_sequential_id: 2006,
          prompt_question: "What does 'home' mean to you?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1624400383522-0a65ce4d020d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          old_sequential_id: 2007,
          prompt_question:
            'What is something that you wish you did differently in your life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1539541417736-3d44c90da315?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 2008,
          prompt_question: 'What do you want people to remember about you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1555817128-342e1c8b3101?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 2009,
          prompt_question:
            'When you were younger, what did you want to be when you grew up and why?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1572715376701-98568319fd0b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1587&q=80',
          old_category: 'Growing Up',
          priority: 'P0',
        },
        {
          old_sequential_id: 2010,
          prompt_question: 'Whose lives have you greatly impacted?',
          category_id: 2,
          image:
            'https://images.unsplash.com/flagged/photo-1567116681178-c326fa4e2c8b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 2011,
          prompt_question:
            "What are some of the greatest adventures you've gone on?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1510662145379-13537db782dc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=739&q=80',
          old_category: 'Adventure',
          priority: 'P1',
        },
        {
          old_sequential_id: 2012,
          prompt_question: 'What is the story of how your parents met?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1603793507927-52f3b7100ca6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 2013,
          prompt_question: 'What was your childhood home like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1521819342394-5f3dd1b43ba1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1209&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 2014,
          prompt_question:
            "What advice did your family members give you that you've never forgotten?",
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1603839834958-ae04ebbb3ec1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 2015,
          prompt_question: 'What were your older relatives like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1605950931390-83f4107ea7a0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 2017,
          prompt_question: 'How did your teachers inspire you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1583468982228-19f19164aee2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1011&q=80',
          old_category: 'School',
          priority: 'P1',
        },
        {
          old_sequential_id: 2018,
          prompt_question:
            "What were some of your family's holiday traditions?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1581954548218-415cd6ee5f4d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 2019,
          prompt_question:
            'What did you enjoy doing with your childhood friends?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1505377059067-e285a7bac49b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 2020,
          prompt_question: 'What prompted you to take on your first job?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1558403194-611308249627?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career',
          priority: 'P3',
        },
        {
          old_sequential_id: 2021,
          prompt_question: 'Write about how you met your significant other',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1531747056595-07f6cbbe10ad?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Love/Marriage',
          priority: 'P1',
        },
        {
          old_sequential_id: 2024,
          prompt_question: 'Write about a job you enjoyed working at',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1557425493-6f90ae4659fc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 2025,
          prompt_question: 'Who have you looked up to over the years and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1581056771107-24ca5f033842?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          old_sequential_id: 2026,
          prompt_question: 'What do you like to read?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1553729784-e91953dec042?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Recreation',
          priority: 'P3',
        },
        {
          old_sequential_id: 2027,
          prompt_question: 'What do some of your favorite songs remind you of?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1569926426428-471bfd09906a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=686&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 2028,
          prompt_question: 'Describe a moment when you felt truly happy',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1625283518288-00362afc8663?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=685&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          old_sequential_id: 2029,
          prompt_question: 'What is the story behind your name or nickname?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1508061538535-6effdf9eb6f5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 2030,
          prompt_question:
            "What is your family's ethnic heritage, and what traditions have meaning for you?",
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1563280583-7c6d205d1188?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1173&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 2031,
          prompt_question: 'How would you describe yourself as a child?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1598973349532-8c5f3361fdbb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          old_sequential_id: 2032,
          prompt_question:
            'When you were a child, what did you think your life would be like in the future?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1546188994-07c34f6e5e1b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2342&q=80',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          old_sequential_id: 2033,
          prompt_question: 'If you had pets growing up, what were they like?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1504595403659-9088ce801e29?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 2034,
          prompt_question: 'Describe a meal that a loved one prepared for you',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1606787503565-7f0931f5a8cf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 2035,
          prompt_question:
            'If you know someone who served in the military, why did they serve?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1571795184552-5f1df723de54?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1152&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 2036,
          prompt_question:
            'When did you realize that you had finally grown up?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1598805294155-77c98099b72f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 2037,
          prompt_question:
            'What inspired you to pursue your past or current career?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career',
          priority: 'P1',
        },
        {
          old_sequential_id: 2038,
          prompt_question: 'How has a mentor helped you in life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Career',
          priority: 'P1',
        },
        {
          old_sequential_id: 2039,
          prompt_question:
            'What historical event do you think defined your generation, and why?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1598363432216-501262ed9cee?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Historical Events',
          priority: 'P2',
        },
        {
          old_sequential_id: 2040,
          prompt_question:
            'What, if any, form of religion or spirituality has influenced your life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1465848059293-208e11dfea17?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1032&q=80',
          old_category: 'Religious',
          priority: 'P3',
        },
        {
          old_sequential_id: 2041,
          prompt_question:
            'Share about a time you received an award or won a contest',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2342&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          old_sequential_id: 2042,
          prompt_question: 'Describe a time you met someone famous',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1505682732560-497f376018e9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2342&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P0',
        },
        {
          old_sequential_id: 2043,
          prompt_question: "Write about an adventurous thing you've done",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1474623809196-26c1d33457cc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Adventure',
          priority: 'P1',
        },
        {
          old_sequential_id: 2044,
          prompt_question:
            'What life situation do you wish you had handled differently?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1523495338267-31cbca7759e2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 2045,
          prompt_question:
            'What were your parents like when you were growing up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1640622304233-7335e936f11b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Parents',
          priority: 'P1',
        },
        {
          old_sequential_id: 2046,
          prompt_question:
            'What were your grandparents like when you were growing up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1541848756149-e3843fcbbde0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1185&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 2047,
          prompt_question:
            'How has your relationship with your siblings changed over the years?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1617331140169-fad1002e160c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 2048,
          prompt_question:
            'What is a kind deed that a friend has done for you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1559225306-3f60aa7b39a3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 2049,
          prompt_question:
            'What did you enjoy about your first romantic relationship?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Love/Marriage',
          priority: 'P3',
        },
        {
          old_sequential_id: 2052,
          prompt_question:
            'What lessons did you learn from an influential figure in your life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1589529800500-8a1a1a047e0e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 2053,
          prompt_question:
            'What family traditions do you hope your children and grandchildren carry on?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1512373374262-e0f6da31389f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 2054,
          prompt_question:
            "What are some important lessons you've learned in life?",
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1599842277567-5af0354c0021?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          old_sequential_id: 2055,
          prompt_question:
            'What words of wisdom would you pass on to your younger family members?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1608686026384-087d06a1c70b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 2056,
          prompt_question: 'How would you like people to remember you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 2058,
          prompt_question:
            'How have your tastes in food changed over the years?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1609590981063-d495e2914ce4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80',
          old_category: 'Growing Up',
          priority: 'P4',
        },
        {
          old_sequential_id: 2059,
          prompt_question:
            'What are some of your earliest memories from elementary school?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1540479859555-17af45c78602?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P3',
        },
        {
          old_sequential_id: 2061,
          prompt_question:
            'What do you remember from your first day of elementary school?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'School',
          priority: 'P3',
        },
        {
          old_sequential_id: 2062,
          prompt_question: 'Write about a special birthday from your childhood',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1615445565741-c60a9edd393f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1106&q=80',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          old_sequential_id: 2063,
          prompt_question: 'What were your childhood summers like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1627721762612-8359efa96ef8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 2064,
          prompt_question: "What do you know about your family's history?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1600713715733-cba308d9301c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Family',
          priority: 'P0',
        },
        {
          old_sequential_id: 2065,
          prompt_question:
            'What was your dream job when you were a child, and what is it now?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1504850012971-3dc85a46dc4a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2342&q=80',
          old_category: 'Career',
          priority: 'P1',
        },
        {
          old_sequential_id: 2066,
          prompt_question: 'What outfits did you enjoy wearing as a teenager?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1528119472819-fa0cf45dbdd2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Growing Up',
          priority: 'P4',
        },
        {
          old_sequential_id: 2067,
          prompt_question:
            'What are some of your proudest achievements from school?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1628243426757-b092ba839ff9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P2',
        },
        {
          old_sequential_id: 2068,
          prompt_question:
            'What were some songs you enjoyed listening to in high school?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1610484826917-0f101a7bf7f4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P3',
        },
        {
          old_sequential_id: 2069,
          prompt_question:
            'If you attended prom, what was the experience like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1583318432730-a19c89692612?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1025&q=80',
          old_category: 'School',
          priority: 'P4',
        },
        {
          old_sequential_id: 2070,
          prompt_question: 'Who had a major influence on you as a teenager?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Growing Up',
          priority: 'P1',
        },
        {
          old_sequential_id: 2071,
          prompt_question:
            'What do you remember from your last days of high school?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1530099486328-e021101a494a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1247&q=80',
          old_category: 'School',
          priority: 'P3',
        },
        {
          old_sequential_id: 2072,
          prompt_question: 'How did you feel when learning how to drive?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1635199844645-11ada4bcd3f9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 2073,
          prompt_question: 'What was your very first car like?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Growing Up',
          priority: 'P3',
        },
        {
          old_sequential_id: 2074,
          prompt_question: 'What were big trends when you were in high school?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1611001716885-b3402558a62b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P2',
        },
        {
          old_sequential_id: 2075,
          prompt_question: 'What were big trends when you were in college?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1641060325163-4548cd523bd8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1331&q=80',
          old_category: 'College',
          priority: 'P2',
        },
        {
          old_sequential_id: 2076,
          prompt_question:
            'What causes were important to you in your younger years, and how have they changed?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1622254936966-4a3c4def576f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Growing Up',
          priority: 'P3',
        },
        {
          old_sequential_id: 2077,
          prompt_question:
            'How would you describe each of your family members in one word?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1523308548892-1979ef64628c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Family',
          priority: 'P4',
        },
        {
          old_sequential_id: 2078,
          prompt_question: "What is a fun concert you've attended?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Recreation',
          priority: 'P2',
        },
        {
          old_sequential_id: 2079,
          prompt_question:
            'Share some fond winter memories from your childhood',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1512334900103-cf75a1cc35c2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2342&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 2080,
          prompt_question:
            'How has your taste in films changed over the years?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1616530940355-351fabd9524b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'Recreation',
          priority: 'P3',
        },
        {
          old_sequential_id: 2081,
          prompt_question:
            'What is your earliest memory with your grandparents?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1600779438084-a87b966aab99?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 2082,
          prompt_question:
            'Write about a restaurant you would love to return to',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 2083,
          prompt_question: 'How did you meet your best friend?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1542039174373-4efa3b3a9db8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Friendship',
          priority: 'P1',
        },
        {
          old_sequential_id: 2084,
          prompt_question: 'What are some memorable moments from this year?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1576766125535-b04e15fd0273?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          old_sequential_id: 2085,
          prompt_question:
            'What financial management lessons would you like to share?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80',
          old_category: 'Financial Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 2086,
          prompt_question:
            'What financial knowledge should a young person have?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1628282928695-29aaa1536c11?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Financial Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 2087,
          prompt_question: 'What investing advice would you like to give?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1604594849809-dfedbc827105?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Financial Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 2088,
          prompt_question:
            'What financial planning lessons would you like to share?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1610375461246-83df859d849d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Financial Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 2089,
          prompt_question: 'What career advice would you like to give?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1476231790875-016a80c274f3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Career Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 2090,
          prompt_question: 'What was your experience buying a home?',
          category_id: 3,
          image:
            'https://images.unsplash.com/flagged/photo-1564767609424-270b9df918e1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80',
          old_category: 'Financial Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 2091,
          prompt_question: 'What was your experience getting a home mortgage?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1634757439914-23b8acb9d411?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=988&q=80',
          old_category: 'Financial Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 2092,
          prompt_question:
            'With what you know now, what would you tell your 20-year-old self?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1526667900883-4a817696e7e8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 2093,
          prompt_question:
            'With what you know now, what would you tell your 30-year-old self?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 2094,
          prompt_question:
            'With what you know now, what would you tell your 40-year-old self?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1543539858-8550023f9f04?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 2095,
          prompt_question:
            'With what you know now, what would you tell your 50-year-old self?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1604668915999-03e1269f6af6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Life Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 2397,
          prompt_question:
            'What is a memorable moment that you shared with your father?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1529074086110-2f27437dc901?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Parents',
          priority: 'P1',
        },
        {
          old_sequential_id: 2398,
          prompt_question: "What are some memorable pranks you've pulled?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1518129979913-10ab8451e143?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 2413,
          prompt_question: 'What do your favorite smells remind you of?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1606791405792-1004f1718d0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 2426,
          prompt_question: 'What 4th of July memories do you have?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1534353900028-ce511ef9351d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 2631,
          prompt_question:
            'Where were you when Donald Trump won the 2016 Presidential Election?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1550531996-ff3dcede9477?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2344&q=80',
          old_category: 'Historical Events',
          priority: 'P4',
        },
        {
          old_sequential_id: 2632,
          prompt_question:
            'Where were you when Barack Obama won the 2008 Presidential Election?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1541872703-74c5e44368f9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2212&q=80',
          old_category: 'Historical Events',
          priority: 'P4',
        },
        {
          old_sequential_id: 2690,
          prompt_question: 'Where were you on September 11th, 2001?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Historical Events',
          priority: 'P2',
        },
        {
          old_sequential_id: 3348,
          prompt_question:
            'How did you feel when you saw your child for the first time?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1543342384-1f1350e27861?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3349,
          prompt_question: 'What have you learned from being a parent?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1560707854-fb9a10eeaace?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3350,
          prompt_question: 'What advice would you share with new parents?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1501510920781-55fe4e2a2c84?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1079&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 3351,
          prompt_question: 'How did you meet your spouse?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1503516459261-40c66117780a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3352,
          prompt_question:
            'What are some of your favorite memories from your wedding day?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3414,
          prompt_question:
            'How did you spend the eve of the new Millennium (12/31/1999)?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1546499275-95fd03eced89?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Historical Events',
          priority: 'P2',
        },
        {
          old_sequential_id: 3415,
          prompt_question: 'What stories do your family recipes remind you of?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3416,
          prompt_question:
            'Describe a time when you were involved in a physical fight',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1513807016779-d51c0c026263?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 3417,
          prompt_question:
            'What are some memorable moments from your childhood sporting days?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1129&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 3418,
          prompt_question:
            'What is something that a younger generation will never experience?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1590928170070-6736c6bc29d3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          old_sequential_id: 3419,
          prompt_question:
            "What is something that you're glad you tried, but do not want to do again?",
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1518654633060-2d7e1b509f6f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          old_sequential_id: 3420,
          prompt_question:
            'What were some big fads from when you were younger?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1647175529944-02270c78d6e3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          old_sequential_id: 3421,
          prompt_question:
            'Share a funny story about something you did that you still laugh about',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1553294868-d3301c4d61f6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 3422,
          prompt_question: "What are some of the scariest things you've seen?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1516410529446-2c777cb7366d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P3',
        },
        {
          old_sequential_id: 3423,
          prompt_question:
            'Describe a time when your gut instinct turned out to be correct',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1544243747-b8ca15da2450?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P4',
        },
        {
          old_sequential_id: 3424,
          prompt_question:
            'What is a life skill you want your children/grandchildren to have?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1509392949348-24e77e5e902d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 3425,
          prompt_question:
            'What is a memorable moment you shared with someone you never met before?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1522010970116-c316275d3924?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P2',
        },
        {
          old_sequential_id: 3426,
          prompt_question:
            "What lessons did you learn from some mistakes you've made in life?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1621410153570-9c55676b0157?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2274&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 3427,
          prompt_question: 'How did your career path change after college?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'College',
          priority: 'P2',
        },
        {
          old_sequential_id: 3428,
          prompt_question: "What is a memorable date you've gone on?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1549934159-af720506e2bb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Love/Marriage',
          priority: 'P2',
        },
        {
          old_sequential_id: 3429,
          prompt_question: 'What is something embarrassing you did as a kid?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1542618101-ddc03e5c3ae5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Childhood',
          priority: 'P4',
        },
        {
          old_sequential_id: 3430,
          prompt_question:
            'What new traits or trends are you noticing in modern society?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1509059852496-f3822ae057bf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=945&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          old_sequential_id: 3431,
          prompt_question:
            "What was your mom's catchphrase (something she said often)?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1617638436040-76505e75940f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3432,
          prompt_question:
            "What was your dad's catchphrase (something he said often)?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1544070062-e5cc24370e72?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3433,
          prompt_question:
            "What was your sibling's catchphrase (something they said often)?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1530083100317-1b635da9af95?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3434,
          prompt_question:
            'What is something your parent said that you will never forget?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1503431153573-96e959f4d9b7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Parents',
          priority: 'P1',
        },
        {
          old_sequential_id: 3435,
          prompt_question:
            "What is something you swear you saw, but don't have any proof of?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1530605290309-ebfe523e6605?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P3',
        },
        {
          old_sequential_id: 3436,
          prompt_question:
            "What is one thing you're proud of, but would never put on your resume?",
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1566357024162-6b73b8a8303f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 3437,
          prompt_question: "What is an amazing place you've traveled to?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1553195029-754fbd369560?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80',
          old_category: 'Travel',
          priority: 'P1',
        },
        {
          old_sequential_id: 3438,
          prompt_question: 'What motto/quote do you live by?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 3439,
          prompt_question:
            "What is some helpful advice you've received in your life?",
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1609954044392-859c21f03569?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 3674,
          prompt_question: 'Write about a time you did something dangerous',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1604303184518-a03ce9ef8898?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 3675,
          prompt_question: 'Share an interesting story about an ancestor',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1458323679487-2ebd81b13c5f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 3676,
          prompt_question:
            'What were some of your favorite songs when you were a kid?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1526662092594-e98c1e356d6a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 3677,
          prompt_question: 'What do you want your kids to remember about you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3678,
          prompt_question:
            'What song do you want to be played at your funeral?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1614226114656-998786bf0955?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 3679,
          prompt_question: 'What traits do you want your kids to have?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1607453998774-d533f65dac99?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 3680,
          prompt_question: 'What memories do you have of playing video games?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Recreation',
          priority: 'P4',
        },
        {
          old_sequential_id: 3681,
          prompt_question:
            'What memories do you have of spending time in nature?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1569949215810-a9b30a1ae3df?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=765&q=80',
          old_category: 'Travel',
          priority: 'P4',
        },
        {
          old_sequential_id: 3682,
          prompt_question: 'What did your ancestors experience during WW2?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1541339246244-261d72e381b7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3683,
          prompt_question:
            'If you could speak to a late relative or friend, what would you say?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1546105766-acd751314c0d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 3684,
          prompt_question: 'What was your earliest memory?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1611957082175-f86766b052ba?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Childhood',
          priority: 'P0',
        },
        {
          old_sequential_id: 3685,
          prompt_question:
            'What glorious athletic moment do you reminisce about?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=674&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 3686,
          prompt_question: 'Share a funny story from your childhood',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1585421079919-44c712bdf839?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          old_sequential_id: 3687,
          prompt_question: 'What crazy story do you need to tell?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1629107103796-560dcf189d60?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 3688,
          prompt_question:
            'If you could read a book again for the first time, what book would you choose?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1527555318242-7e63474a9f77?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1139&q=80',
          old_category: 'Recreation',
          priority: 'P2',
        },
        {
          old_sequential_id: 3689,
          prompt_question:
            "What was the biggest 'Wow, what a small world' moment for you?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1505886410478-e9e273c2ac09?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2048&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P3',
        },
        {
          old_sequential_id: 3690,
          prompt_question:
            "What did you do when you were a kid that kids can't do anymore?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1522780209919-d8d8b64e0e9e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=987&q=80',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          old_sequential_id: 3691,
          prompt_question:
            'What movie instantly takes you back to your childhood?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1599623560574-39d485900c95?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 3692,
          prompt_question: "What is a weird coincidence you've experienced?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1570303345338-e1f0eddf4946?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2271&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P4',
        },
        {
          old_sequential_id: 3693,
          prompt_question: "What is some college advice you wish you'd taken?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P3',
        },
        {
          old_sequential_id: 3694,
          prompt_question: 'What is the story of your first love?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1586411168260-4f55622868c5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Love/Marriage',
          priority: 'P1',
        },
        {
          old_sequential_id: 3695,
          prompt_question: 'How did your parents meet?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1543932927-a9def13a0e7c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 3696,
          prompt_question: 'Where did your mother grow up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1589436417637-a099bbad19f6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1204&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3697,
          prompt_question: 'Where did your father grow up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3698,
          prompt_question: 'Where did your grandparents grow up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1501282707394-21a7c16c6538?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=668&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3699,
          prompt_question: 'Where did your grandparents meet?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1490349708435-19d432984978?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1329&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3700,
          prompt_question: 'Where did your parents get married?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1551049699-b58eccc77864?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3701,
          prompt_question: 'What happened on the day you were born?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1507688270584-0566e2c493f6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 3702,
          prompt_question: 'What is the source of your name?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1551022288-ed9a66777d5e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 3703,
          prompt_question:
            'What happened on the day your sibling(s) were born?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1638082375938-ef7d55856ff8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=703&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 3704,
          prompt_question: 'Which person in your family do you look like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1529156123408-1af6e11ab99b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1331&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3705,
          prompt_question: 'Which person in your family do you act like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1528739065092-ffa27b33ef2d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3706,
          prompt_question:
            'What were some of the illnesses your parents experienced when they were younger?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1584650426938-65812c96fefc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Parents',
          priority: 'P4',
        },
        {
          old_sequential_id: 3707,
          prompt_question:
            'What are some lessons your parents learned from past experiences?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1503160814947-656030efef06?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 3708,
          prompt_question: 'What was school like for your parents?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1605627079912-97c3810a11a4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1107&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3709,
          prompt_question:
            "What is your family's national background (English, German, Russian, etc.)?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 3710,
          prompt_question:
            'What were some of the jobs that your parents had when they were young?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1507914464562-6ff4ac29692f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Parents',
          priority: 'P4',
        },
        {
          old_sequential_id: 3711,
          prompt_question:
            'What were some awards that your parents received when they were young?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1582036683068-7842b873954e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=786&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 3712,
          prompt_question:
            'What stories does your mom tell about the school she attended?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1602173979371-c3fda6f4f2d4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3713,
          prompt_question:
            'What stories does your dad tell about the school he attended?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2232&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 3714,
          prompt_question: 'Share an amusing story about a relative',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1525267219888-bb077b8792cc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 3715,
          prompt_question:
            'If your parents re-married, what was it like meeting your stepparents?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1592498721428-b4b879a0acb1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1664&q=80',
          old_category: 'Parents',
          priority: 'P4',
        },
        {
          old_sequential_id: 3716,
          prompt_question: 'When did a gut feeling save your life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1621960362235-85191f58be3f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P3',
        },
        {
          old_sequential_id: 3717,
          prompt_question:
            'What are some of your best stories from boot camp/basic training?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1609261251969-6a33c079c40f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 3718,
          prompt_question: 'What is something that has surprised you in life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1639986168426-0616506bbae1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          old_sequential_id: 3719,
          prompt_question:
            'What are some interesting occupations your ancestors held?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1571505280193-4b4e29712a77?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 3720,
          prompt_question:
            'What scents bring back memories of a special time in your life?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1579101451346-4d0cd752f4b8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          old_sequential_id: 3721,
          prompt_question: "What is a major risk you've taken in life?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1597852075234-fd721ac361d3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          old_sequential_id: 3722,
          prompt_question: 'What games did you play when you were a kid?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1475276984180-2762e8fdb82f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          old_sequential_id: 3723,
          prompt_question: 'What was the anthem of your teenage years?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1594897966142-f8eaffcbe6d7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 3724,
          prompt_question: 'What creepy places have you been to?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1625517306624-afd1223cfdc3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P4',
        },
        {
          old_sequential_id: 3725,
          prompt_question:
            'What discontinued item would you bring back, and why?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1524779709304-40b5a3560c60?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1076&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 3726,
          prompt_question: 'What is your 1 in 1000 story?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/935949/pexels-photo-935949.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Unusual Experiences',
          priority: 'P3',
        },
        {
          old_sequential_id: 3727,
          prompt_question:
            "What's one story that you and your sibling(s) swear to take to your graves?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1617979752054-dd6395e9de5a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1173&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 4860,
          prompt_question:
            'Where were you on the day Apollo 11 landed on the moon?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1614726365930-627c75da663e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2274&q=80',
          old_category: 'Historical Events',
          priority: 'P2',
        },
        {
          old_sequential_id: 4928,
          prompt_question:
            'What is something you learned from a parent that you never want to forget?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1596734098749-8691be5f0d49?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Parents',
          priority: 'P0',
        },
        {
          old_sequential_id: 5506,
          prompt_question: 'What are some negotiating tips?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1560250084-db7634c63f8a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 5837,
          prompt_question: 'What were your first jobs?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1504222490345-c075b6008014?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 5849,
          prompt_question: 'What jobs did you have early in your career?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1643651577200-d5438cd71eff?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Career',
          priority: 'P4',
        },
        {
          old_sequential_id: 5878,
          prompt_question:
            'What happened when you learned you were going to be a parent?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1634856435843-9f5c207b0db5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Parents',
          priority: 'P1',
        },
        {
          old_sequential_id: 5879,
          prompt_question:
            'Where did you meet your first boyfriend/girlfriend?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1493732753663-827f6ef7832b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Love/Marriage',
          priority: 'P4',
        },
        {
          old_sequential_id: 5880,
          prompt_question:
            'What kind of television or movies do you like to watch?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1615986201152-7686a4867f30?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1325&q=80',
          old_category: 'Recreation',
          priority: 'P4',
        },
        {
          old_sequential_id: 5881,
          prompt_question: 'How do you feel about the place where you grew up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1527863280617-15596f92e5c8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 5882,
          prompt_question:
            'What subjects did you enjoy in school, and how do you feel about them now?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1560785496-3c9d27877182?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'School',
          priority: 'P3',
        },
        {
          old_sequential_id: 5884,
          prompt_question:
            'Write about a period of your life during which you underwent a major change',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1593347535897-06149dba667c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Growing Up',
          priority: 'P0',
        },
        {
          old_sequential_id: 5885,
          prompt_question: 'How did you feel after learning how to drive?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1536317203120-03881cb89d41?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 5886,
          prompt_question: 'What do you enjoy about your job?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1550071593-fd1bdaf1f93c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 5887,
          prompt_question:
            'When was the first time you truly felt like an adult?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1484353371297-d8cfd2895020?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1179&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 6680,
          prompt_question: 'What are some things you never outgrew?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1586490157823-cd760f9ed5f6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Growing Up',
          priority: 'P4',
        },
        {
          old_sequential_id: 6681,
          prompt_question:
            'What food did you eat that you seriously regretted afterwards?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1653877490794-188135cd450b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P4',
        },
        {
          old_sequential_id: 6682,
          prompt_question:
            'What are the things no one tells you about living alone?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1582482046923-66e1d09c6aa4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1174&q=80',
          old_category: 'Life Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 6683,
          prompt_question:
            'What is something ridiculous that you believed as a child?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1543893419-fcc585654853?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Childhood',
          priority: 'P4',
        },
        {
          old_sequential_id: 6684,
          prompt_question:
            'What is something you insist on doing the old-fashioned way?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1547357812-b5afb3656fc1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 6685,
          prompt_question:
            "What are some of your parents' favorite stories about you that you have no recollection of?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1511852365831-4c1b2b2b1325?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 6686,
          prompt_question:
            'What is something unexpected that happened to you on vacation?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1595650248893-df56f2066e04?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Travel',
          priority: 'P2',
        },
        {
          old_sequential_id: 6687,
          prompt_question:
            "What are some of the sneakiest things you've done in school?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1569173675610-42c361a86e37?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1167&q=80',
          old_category: 'School',
          priority: 'P4',
        },
        {
          old_sequential_id: 6688,
          prompt_question:
            "What was your parents' most embarrassing moment with technology?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1422015347944-9dd46d16bd0b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Parents',
          priority: 'P4',
        },
        {
          old_sequential_id: 6689,
          prompt_question:
            'What is something you saw or experienced as a child that you will never forget?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1543332143-4e8c27e3256f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2334&q=80',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          old_sequential_id: 6690,
          prompt_question: 'What are some songs that remind you of your youth?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1623184169148-d872f5f1f034?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1173&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 6691,
          prompt_question:
            'What significant cultural events have occurred in your lifetime?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1590232670695-17fe0b35f454?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2346&q=80',
          old_category: 'Historical Events',
          priority: 'P1',
        },
        {
          old_sequential_id: 6692,
          prompt_question: 'What are your thoughts about mortality?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1576686680193-8678028d1362?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 6693,
          prompt_question:
            'What is one thing that people should not worry so much about?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1543333995-a78aea2eee50?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 6694,
          prompt_question: 'What is your secret for a happy life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1479936343636-73cdc5aae0c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
          old_category: 'Life Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 6695,
          prompt_question:
            'What do you wish younger people understood about life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1618323233130-3fa219544629?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 6696,
          prompt_question: 'How has your greatest passion changed over time?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1501492765677-f07c5f3d87db?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 6697,
          prompt_question:
            'What major technological changes have occurred in your lifetime?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1554921027-b91f0beeb07d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Historical Events',
          priority: 'P4',
        },
        {
          old_sequential_id: 6732,
          prompt_question:
            "What were some of your biggest 'near misses' in life?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1596395819057-e37f55a8516b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          old_sequential_id: 6742,
          prompt_question: 'What motivated you to join the military?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1596144086603-679a540a2b28?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 6743,
          prompt_question:
            'How does your military service affect your life today?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1560393733-69cfed852a1b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 6744,
          prompt_question: 'Why did you pick the service branch you joined?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1608396941316-ea89219bd56e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 6745,
          prompt_question:
            'What advice do you have for people considering joining the military?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1639487015979-5834df23ca5b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=655&q=80',
          old_category: 'Military',
          priority: 'P3',
        },
        {
          old_sequential_id: 6746,
          prompt_question: 'Where did you travel during your military service?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1620059116993-398c21ce8406?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Military',
          priority: 'P3',
        },
        {
          old_sequential_id: 6747,
          prompt_question:
            'How did you stay in touch with loved ones during your service?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1620058689342-80271a734f23?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Military',
          priority: 'P1',
        },
        {
          old_sequential_id: 6748,
          prompt_question: 'What did you do when on military leave?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1542328025-50d8b06fc769?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 6749,
          prompt_question:
            'What did you do during your spare time in the military?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1609692235164-394d6828466c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Military',
          priority: 'P4',
        },
        {
          old_sequential_id: 6750,
          prompt_question: 'What was a typical day in basic training like?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1588450248442-1c8357368dba?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P3',
        },
        {
          old_sequential_id: 6751,
          prompt_question:
            'Who were your closest friends during your time in the military?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1627736942513-04b6ff272603?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P2',
        },
        {
          old_sequential_id: 6752,
          prompt_question: 'How did your military service impact you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1620057285999-c0fb5f8161ce?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P1',
        },
        {
          old_sequential_id: 6761,
          prompt_question:
            'What was your career path after you left the military?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1559736220-66fc1882555d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P3',
        },
        {
          old_sequential_id: 6972,
          prompt_question:
            "How useful is it to get a personal introduction into a company I'm applying to?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1598257006458-087169a1f08d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 6973,
          prompt_question:
            'How much time do hiring managers actually spend reviewing resumes?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1549923746-9507eec27243?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 6974,
          prompt_question:
            'What are some good ways to follow up after an interview?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Career Advice',
          priority: 'P4',
        },
        {
          old_sequential_id: 6975,
          prompt_question:
            'What are some good questions to ask an interviewer?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1607544836657-08d9c1d97afe?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
          old_category: 'Career Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 6976,
          prompt_question:
            'What are the differences between applying for an internship versus a full-time job?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1622675205169-901710ac8643?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 6977,
          prompt_question: 'How helpful are cover letters?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1562564055-71e051d33c19?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 6997,
          prompt_question:
            'How much research should I do before a job interview?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1549923746-b7f3a7e3c35d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 7191,
          prompt_question:
            'Describe a song that could have been written about you',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1611680580904-7be8bb7a5e88?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=686&q=80',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 7301,
          prompt_question: 'Write about a summer job you had',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1590820292118-e256c3ac2676?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2232&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 7322,
          prompt_question: 'What are some tips for writing a good resume?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1602407294553-6ac9170b3ed0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
          old_category: 'Career Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 7780,
          prompt_question: "How did you celebrate New Year's Eve?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1609421141185-8a4f37a5d063?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=720&q=80',
          old_category: 'General,Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 7926,
          prompt_question: 'What memories do you have of BBQs or picnics?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1623944889288-cd147dbb517c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 8144,
          prompt_question:
            'What happy memories come to mind when you think of your mom?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1615332590711-8a5a3364631c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8165,
          prompt_question: 'What has work life taught you?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80',
          old_category: 'Career',
          priority: 'P3',
        },
        {
          old_sequential_id: 8166,
          prompt_question: 'What have your kids taught you?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1598124196910-8c69ccabbf9b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 8167,
          prompt_question: 'When did you know your spouse was the one"?"',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1543420502-52efc1a35184?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Love/Marriage',
          priority: 'P1',
        },
        {
          old_sequential_id: 8168,
          prompt_question: 'What hobbies did you enjoy as a child?',
          category_id: 1,
          image:
            'https://images.unsplash.com/flagged/photo-1568004614679-c938da0922fb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          old_sequential_id: 8169,
          prompt_question:
            'What are the pros and cons of buying versus renting a home?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1519918448158-956d40b0d8fe?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=690&q=80',
          old_category: 'Financial Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8170,
          prompt_question:
            'What are some of your favorite camping or hiking memories?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1606474226448-4aa808468efc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1090&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 8171,
          prompt_question:
            'If you played sports in school, what motivated you to join the team?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1609422644211-a85c36ee36a7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P4',
        },
        {
          old_sequential_id: 8172,
          prompt_question:
            "What is a memory you have of a beautiful place you've visited",
          category_id: 1,
          image:
            'https://images.pexels.com/photos/2339009/pexels-photo-2339009.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Travel',
          priority: 'P1',
        },
        {
          old_sequential_id: 8173,
          prompt_question: 'How did you choose where to settle down?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1628624747278-224ee8fa1f0d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 8174,
          prompt_question:
            'How often do you visit the place where you grew up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1552360906-8cb62bb70825?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1154&q=80',
          old_category: 'Growing Up',
          priority: 'P3',
        },
        {
          old_sequential_id: 8175,
          prompt_question:
            'Write about a challenge/difficulty you overcame in your career',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/8872549/pexels-photo-8872549.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career',
          priority: 'P2',
        },
        {
          old_sequential_id: 8176,
          prompt_question:
            'What do you wish you knew when you entered the workforce?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1600275669439-14e40452d20b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8177,
          prompt_question: 'How did you respond to tough interview questions?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1616587894289-86480e533129?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8178,
          prompt_question:
            'What advice would you give your younger self starting your career?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1531537571171-a707bf2683da?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Career Advice',
          priority: 'P2',
        },
        {
          old_sequential_id: 8179,
          prompt_question:
            'Write about a person or event that completely changed your outlook on life',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1509029032154-54ba8b3216d4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 8180,
          prompt_question: 'Write about an unexpected friendship you made',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1536700106091-24e6057a6fb0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=830&q=80',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 8181,
          prompt_question: 'How did you feel when you left for college?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1552130632-a5f068fed735?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=735&q=80',
          old_category: 'College',
          priority: 'P4',
        },
        {
          old_sequential_id: 8182,
          prompt_question:
            'How did your parents feel when you left for college?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1505189014261-0148f9aefa85?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'College',
          priority: 'P4',
        },
        {
          old_sequential_id: 8183,
          prompt_question: 'What are some things you are grateful for in life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1588211500239-39d78ed7b505?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=699&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 8184,
          prompt_question:
            'Write about a tough experience that taught you a valuable lesson',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1498576260462-eefc9d0ce9f7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2369&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 8185,
          prompt_question: "Write about a special gift you've received",
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1524677380467-30abe3c55345?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 8186,
          prompt_question: 'What skills are you proud of?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1609881583302-61548332039c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=888&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 8187,
          prompt_question: 'Write about a memorable summer vacation',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1596120236172-231999844ade?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 8188,
          prompt_question:
            'What are some things you do now that you never did when you were younger?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1560706980-0ee43b01f4c4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 8189,
          prompt_question:
            'Write about a vacation where things did not go as planned',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1602506272597-b44a3e67701e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Travel',
          priority: 'P3',
        },
        {
          old_sequential_id: 8190,
          prompt_question: 'What was it like growing up in the 50s?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1457274612300-bb5e37ddfe6d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 8191,
          prompt_question: 'What was it like growing up in the 60s?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1577028266074-987307dcc120?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1135&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 8192,
          prompt_question: 'What was it like growing up in the 70s?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1472806679307-eab7abd1eb32?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 8193,
          prompt_question: 'What was it like growing up in the 80s?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1595355115488-f18d14e02afe?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2224&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          old_sequential_id: 8194,
          prompt_question:
            "What are some differences between your and your parents' generations?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1488693161025-5f967b74de89?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1159&q=80',
          old_category: 'Parents',
          priority: 'P3',
        },
        {
          old_sequential_id: 8195,
          prompt_question:
            "What are some differences between your and your children's generations?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1599663253408-ddd8dadac635?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 8196,
          prompt_question:
            'What story or tradition has been passed down through the generations in your family?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1577071309899-d44b2b1b7b5b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=685&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 8197,
          prompt_question: 'What was a pivotal turning point in your life?',
          category_id: 3,
          image: '',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 8198,
          prompt_question: 'Write about a memorable road trip',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1468818438311-4bab781ab9b8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Travel',
          priority: 'P3',
        },
        {
          old_sequential_id: 8199,
          prompt_question:
            'What story do friends or family members always tell about you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1581579186913-45ac3e6efe93?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 8200,
          prompt_question:
            'How did your heritage play a role in your upbringing?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1585302614556-7b0eaa75f353?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1064&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8201,
          prompt_question: 'Share a memory of cooking with a loved one',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1586195831465-e769c717f1e1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 8202,
          prompt_question:
            "What is something you wish you'd learned earlier in life?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1589424987100-72303ec43d04?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=692&q=80',
          old_category: 'Life Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8203,
          prompt_question: 'Write about an accomplishment you are proud of',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1571008592377-e362723e8998?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          old_sequential_id: 8204,
          prompt_question: 'Share a treasured memory of your grandparents',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1554331292-735256644d5f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8205,
          prompt_question: 'Write about a treasured memory of your parents',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1628191010603-d82621898da2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2342&q=80',
          old_category: 'Parents',
          priority: 'P1',
        },
        {
          old_sequential_id: 8206,
          prompt_question:
            'What historical event made a significant impact on your life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1623546835563-e2419bae5da0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Historical Events',
          priority: 'P2',
        },
        {
          old_sequential_id: 8207,
          prompt_question: 'Share a memory of a special family celebration',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1533777419517-3e4017e2e15a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8208,
          prompt_question: 'Share a memory of a family reunion',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1592153978217-6913256c7e1e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 8209,
          prompt_question: 'Share a memory of a college reunion',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1529832588601-c01e066263a8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'College',
          priority: 'P3',
        },
        {
          old_sequential_id: 8210,
          prompt_question: 'What are some fond memories you have of your kids?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1627662235835-1c1d3817418e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1325&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8211,
          prompt_question: 'How did becoming a parent impact your life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1585183575305-750ab15467b6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Parents',
          priority: 'P1',
        },
        {
          old_sequential_id: 8212,
          prompt_question:
            'What was a defining moment of your college experience?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1536925155833-43e9c2b2f499?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'College',
          priority: 'P1',
        },
        {
          old_sequential_id: 8213,
          prompt_question:
            'What places did you visit often as a child, and what did you do there?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1597172284683-743396507140?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=689&q=80',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          old_sequential_id: 8214,
          prompt_question:
            'How has your relationship with your mom changed over the years?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1599418175086-598d948cd6ac?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 8215,
          prompt_question:
            'How has your relationship with your dad changed over the years?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1482235225574-c37692835cf3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80',
          old_category: 'Parents',
          priority: 'P2',
        },
        {
          old_sequential_id: 8216,
          prompt_question: 'Share a treasured memory of a sibling',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1599418176302-8ec1a97dab39?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          old_sequential_id: 8217,
          prompt_question:
            'What self-improvement advice has helped you in life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1554290712-e640351074bd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1072&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 8218,
          prompt_question:
            'What have been some of the highlights of your career?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career',
          priority: 'P1',
        },
        {
          old_sequential_id: 8219,
          prompt_question:
            'How would you describe your career path in college?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Career',
          priority: 'P2',
        },
        {
          old_sequential_id: 8220,
          prompt_question:
            'What is something you wish you had done differently in your career?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8221,
          prompt_question:
            'What are some things that nobody tells you about job searching?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1606836606984-ceb5bbc93e28?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P4',
        },
        {
          old_sequential_id: 8222,
          prompt_question:
            'What advice would you share with a veteran transitioning to civilian life?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1609519734087-abdf808c6ff9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Military',
          priority: 'P3',
        },
        {
          old_sequential_id: 8223,
          prompt_question:
            'How did your college experience shape you as an individual?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'College',
          priority: 'P2',
        },
        {
          old_sequential_id: 8224,
          prompt_question:
            'Share a unique experience you had in another country',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1522689764216-4e6966e5e444?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Travel',
          priority: 'P2',
        },
        {
          old_sequential_id: 8225,
          prompt_question:
            'What advice would you give to someone moving to a different state or country?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1580709839515-54b8991e2813?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2258&q=80',
          old_category: 'Life Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8226,
          prompt_question:
            "Write about some hidden gems you've enjoyed visiting",
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1583364493238-248032147fbd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'Travel',
          priority: 'P3',
        },
        {
          old_sequential_id: 8227,
          prompt_question: "What is some good career advice you've received?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 8228,
          prompt_question: 'Write about a classmate who influenced your life',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1490424660416-359912d314b3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'School',
          priority: 'P4',
        },
        {
          old_sequential_id: 8229,
          prompt_question:
            'Write about a formative experience you had with close friends',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1632215865645-3efa9af21424?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Friendship',
          priority: 'P3',
        },
        {
          old_sequential_id: 8230,
          prompt_question:
            'What experiences bonded you to the friends you still keep in touch with?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1594923544727-8794d5914331?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1160&q=80',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 8231,
          prompt_question:
            'Write about an experience or event that brings your family together',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1576867757603-05b134ebc379?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          old_sequential_id: 8232,
          prompt_question:
            "What traditions do you / your family have? What's a memory that you have of the tradition?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1530062845289-9109b2c9c868?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8233,
          prompt_question: 'Share some memories of your childhood best friend',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1569948936239-908a7bc95edc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 8234,
          prompt_question: 'Share some memories of your college best friend',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1528916451049-e5d097b61db2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 8235,
          prompt_question:
            'What memories do you have of your current best friend',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/3754687/pexels-photo-3754687.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Friendship',
          priority: 'P2',
        },
        {
          old_sequential_id: 8236,
          prompt_question:
            'How did your family heritage shape you as a person?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1589035526958-bd6821aca8be?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          old_sequential_id: 8237,
          prompt_question:
            'What were you afraid of as a young person that no longer bothers you?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1560275619-4662e36fa65c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2100&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 8238,
          prompt_question:
            'Write about an interesting project you worked on as a student',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1564429097439-e400382dc893?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'School',
          priority: 'P4',
        },
        {
          old_sequential_id: 8239,
          prompt_question:
            'What were some memorable job interviews you have had?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Career',
          priority: 'P4',
        },
        {
          old_sequential_id: 8360,
          prompt_question:
            'What special memories do you have of Independence Day BBQs or picnics?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1579405317876-9340f1d26061?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 8423,
          prompt_question:
            'Write about a time a stranger showed you kindness or helped you',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1547082688-9077fe60b8f9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1332&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 8562,
          prompt_question:
            "What's a story from your youth that you'd like your kids to know",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1555009393-f20bdb245c4d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=987&q=80',
          old_category: 'Growing Up',
          priority: 'P1',
        },
        {
          old_sequential_id: 8857,
          prompt_question:
            'Write about someone who made a difference in your life',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 8970,
          prompt_question: 'Describe a scary or frightening experience you had',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1519376108558-7b6471e87264?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1157&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P3',
        },
        {
          old_sequential_id: 9207,
          prompt_question: "What's the oldest thing in your house?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1518893883800-45cd0954574b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1034&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          old_sequential_id: 9426,
          prompt_question: 'Who or what are you thankful for in life?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1648737965782-94fb1b30f768?ixlib=rb-1.2.1&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          old_sequential_id: 10968,
          prompt_question: 'What were some memorable moments from 2021?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1612277795511-39caabca8185?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          old_sequential_id: 11240,
          prompt_question: 'Who is a historical figure you admire? Why?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1643113231846-65fbe62ee7ab?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
          old_category: 'Historical Events',
          priority: 'P4',
        },
        {
          old_sequential_id: 11707,
          prompt_question: 'Who is a woman that you admire? Why?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 15074,
          prompt_question:
            'What are some of your favorite ways to relax and how have they changed over time?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 18481,
          prompt_question:
            'What music or genre reminds you of your childhood and why?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1552481543-60396b5b00f7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 18482,
          prompt_question:
            'CDs, radio, concerts - what memorable ways have you enjoyed music?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1565035010268-a3816f98589a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 18483,
          prompt_question:
            "What's on your current playlist now? How did you get introduced to it?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1557511113-84fb922d34d5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1314&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 18484,
          prompt_question:
            'Where did your taste in music come from? Family? Learning an instrument?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1540593463874-59835505e99d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 18485,
          prompt_question:
            "What's one song or artist you can't help but sing/dance to anytime it's on?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1528567656495-d439e32f6be1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 135129,
          prompt_question:
            'What advice have you given to your kids or received from your father?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1621184455907-322ea9591057?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2370&q=80',
          old_category: 'Life Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 136003,
          prompt_question:
            'Share a memory of a time you had to step out of your comfort zone',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1522163182402-834f871fd851?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2303&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          old_sequential_id: 136237,
          prompt_question: 'What makes someone a meaningful friend, and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2670&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 136238,
          prompt_question:
            "What's a challenge you were able to pass with the support of your friends?",
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1576014131795-d440191a8e8b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2671&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 136239,
          prompt_question:
            "What's a memory you've experienced with a friend that you'll never forget?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1561020545-6c41c0fa4d60?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=998&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 136240,
          prompt_question:
            "What's your go-to activity you'd always do with your friend(s)?",
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1517699418036-fb5d179fef0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2234&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 136594,
          prompt_question:
            'What is something you appreciate about where you live?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1585938389612-a552a28d6914?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2360&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 137965,
          prompt_question:
            'What advice would you give to a recent graduate who is starting their first job?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/1139317/pexels-photo-1139317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 137983,
          prompt_question:
            'In what ways have you challenged yourself in the past? What did you learn?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/314703/pexels-photo-314703.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 139135,
          prompt_question: 'What are some ways you relax on a day off?',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/3865728/pexels-photo-3865728.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 139136,
          prompt_question:
            'What do you feel after you partake in self-care activities?',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 139137,
          prompt_question:
            "What's a memory of a trip where you completely felt stress-free?",
          category_id: 1,
          image:
            'https://images.pexels.com/photos/7968296/pexels-photo-7968296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 139138,
          prompt_question:
            'How has relaxation or mindfulness practices motivated you in your life?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/321576/pexels-photo-321576.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 139208,
          prompt_question: 'What do you love about your hometown and why?',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          old_sequential_id: 139946,
          prompt_question:
            'How do you maintain meaningful connections with important people in your life?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/286625/pexels-photo-286625.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P3',
        },
        {
          old_sequential_id: 142127,
          prompt_question: 'What would you tell your younger self, and why?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/7479830/pexels-photo-7479830.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 142128,
          prompt_question:
            'Write a letter to a late relative or friend. What would you say and why?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/3018993/pexels-photo-3018993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 142129,
          prompt_question:
            'What would you put in a letter for someone who needed encouragement?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/6383158/pexels-photo-6383158.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 142130,
          prompt_question:
            'Write a letter to your future self about your hopes and dreams.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/123335/pexels-photo-123335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 143961,
          prompt_question:
            'How has recording your life made a difference in how you feel?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/7120841/pexels-photo-7120841.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 145009,
          prompt_question:
            "What would you like to know about your family's history, and why?",
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1600713715733-cba308d9301c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 145010,
          prompt_question:
            'List and describe as many family members you remember.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/1835927/pexels-photo-1835927.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 145011,
          prompt_question:
            'What is a family heirloom you possess and what is the story behind it?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/6154083/pexels-photo-6154083.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 145012,
          prompt_question:
            'Write about a current family tradition, or one you would start and why.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5728314/pexels-photo-5728314.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 145013,
          prompt_question:
            "What meaning or history is behind your family's surname?",
          category_id: 3,
          image:
            'https://images.pexels.com/photos/2337848/pexels-photo-2337848.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148047,
          prompt_question:
            'Write about a go-to fall activity and why you enjoy it.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/10174532/pexels-photo-10174532.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148048,
          prompt_question:
            'Write about a precious fall memory from your childhood.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/4173132/pexels-photo-4173132.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148049,
          prompt_question: 'What are you thankful for this fall?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/4122004/pexels-photo-4122004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148050,
          prompt_question: 'Describe your perfect fall day!',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/14039924/pexels-photo-14039924.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148051,
          prompt_question: 'What were your goals, and did you accomplish them?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/5717463/pexels-photo-5717463.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148052,
          prompt_question:
            'What song or genre of music reminds you of your childhood, and why?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1552481543-60396b5b00f7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148053,
          prompt_question:
            'What games did you play growing up? Do you still play them now?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1475276984180-2762e8fdb82f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 148054,
          prompt_question:
            "What is something new you've learned before, or want to learn?",
          category_id: 1,
          image:
            'https://images.pexels.com/photos/4350050/pexels-photo-4350050.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 150422,
          prompt_question: 'Who or what are you thankful for this year?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/50601/brothers-boys-kids-baby-50601.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 151167,
          prompt_question:
            'What major milestones in your life will you never forget, and why?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/7973120/pexels-photo-7973120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 151168,
          prompt_question:
            'What have you celebrated recently that meant a lot to you?',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/1024969/pexels-photo-1024969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 151169,
          prompt_question:
            'What word or phrase would you use to describe your 2022, and why?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/6995437/pexels-photo-6995437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 151170,
          prompt_question:
            'What milestones in life are you looking forward to, and why?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 151171,
          prompt_question:
            'As this year comes to an end, what memories are you grateful for, and why?',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/3778966/pexels-photo-3778966.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 153602,
          prompt_question:
            'Write a letter to yourself to set your intentions for the month and year ahead.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/3951845/pexels-photo-3951845.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 153603,
          prompt_question:
            'Dig deeper by listing your 2023 wants and why those are important to you.',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/13088177/pexels-photo-13088177.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 153604,
          prompt_question:
            'What breakthrough moments have you experienced before?',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/3777580/pexels-photo-3777580.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 153605,
          prompt_question:
            'Compare and contrast this January with last January.',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/5386754/pexels-photo-5386754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 153606,
          prompt_question:
            'Use this mindful strategy to reflect on your January.',
          category_id: 3,
          image:
            'https://images.pexels.com/photos/5417629/pexels-photo-5417629.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 153646,
          prompt_question:
            "What advice can you share to help someone achieve their New Year's resolution?",
          category_id: 2,
          image:
            'https://images.pexels.com/photos/288394/pexels-photo-288394.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 155751,
          prompt_question:
            'Write a letter of appreciation for yourself or a loved one.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1581022294699-89ec4e5338c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2670&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 155752,
          prompt_question:
            'What was a book, article, or reading that shaped you and why?',
          category_id: 1,
          image:
            'https://images.pexels.com/photos/1005012/pexels-photo-1005012.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Growing Up',
          priority: 'P4',
        },
        {
          old_sequential_id: 155753,
          prompt_question:
            'Use the acronym LOVE to describe your February memories.',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1542948338-ded3dbb75080?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2670&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 155754,
          prompt_question:
            'If your life were a book, what would be the title and why?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1532294220147-279399e4e00f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2670&q=80',
          old_category: 'Life Reflection',
          priority: 'P4',
        },
        {
          old_sequential_id: 155755,
          prompt_question:
            'What comes to mind when you think of a "gift that keeps on giving?"',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1505455184862-554165e5f6ba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2669&q=80',
          old_category: 'General',
          priority: 'P4',
        },
        {
          old_sequential_id: 156357,
          prompt_question:
            'What relationship advice would you give to your younger self?',
          category_id: 3,
          image:
            "https://images.unsplash.com/photo-1526834527924-83a042ea7711?ixlib=rb-4.0.3&ixid=MnwxM[']90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          old_category: 'Love/Marriage',
          priority: 'P4',
        },
        {
          old_sequential_id: 8382,
          prompt_question: 'What is something every young person should know?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2370&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          old_sequential_id: 8492,
          prompt_question: 'How did you spend your summers growing up?',
          category_id: 1,
          image:
            'https://images.unsplash.com/photo-1483489571097-0ca295ba3d08?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2372&q=80',
          old_category: 'Growing Up',
          priority: 'P0',
        },
        {
          old_sequential_id: 11395,
          prompt_question:
            'Who is a woman who has positively impacted your life and how did they impact it?',
          category_id: 3,
          image:
            'https://images.unsplash.com/photo-1534821084228-d985662dfb56?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1035&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('prompt', null, {});
  },
};
