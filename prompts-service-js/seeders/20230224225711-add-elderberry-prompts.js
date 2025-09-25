module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'prompt',
      [
        {
          id: null,
          prompt_question:
            'What advice would you give to be successful professionally ?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Career Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give to be successful in life?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Write about a time you asked for help or support, and describe the outcome.',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share a memory of a time you stepped out of your comfort zone.',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/5589140/pexels-photo-5589140.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give to someone just starting their career?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1573497491208-6b1acb260507?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give someone switching careers?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/4960335/pexels-photo-4960335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give some considering an encore career?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/5990271/pexels-photo-5990271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            "What's your strategy for overcoming setbacks in life?",
          category_id: 2,
          image:
            'https://media.istockphoto.com/photos/businessman-burying-his-head-uner-a-laptop-asking-for-help-picture-id658516626?k=20&m=658516626&s=612x612&w=0&h=FfwvuSmCRYeuZQe-LVjSOEDP8FMqRv1wK8RFluXZauE=',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'How big of a risk is too big of a risk?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/690737/pexels-photo-690737.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Share a memory of a time you made a single change that led to a significant improvement in your life.',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1457342813143-a1ae27448a82?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'How has your definition of success changed over time?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/7567565/pexels-photo-7567565.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What are your values that shaped who you are today?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1609139003551-ee40f5f73ec0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'When did you feel you\'d "made it" in life, and what did that mean to you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share your memory of the most exciting point in your career.',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80',
          old_category: 'Career',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share your strategies for maintaining maintain work-life balance.',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1466228432269-af42b400b934?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1228&q=80',
          old_category: 'Career',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'Whose career inspires you, and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1559223694-98ed5e272fef?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give for managing time wisely?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/5648076/pexels-photo-5648076.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: "What's a good way to prepare for an interview?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Career Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What strategies do you use when you feel stuck at work or in life?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/8192197/pexels-photo-8192197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'Who has inspired you in life, and how?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1470277760377-4cf074a2f7bf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1161&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share a memory of a moment in time where you felt inspired by something or someone.',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/3758105/pexels-photo-3758105.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What advice do you have for coping with stress or feelings of being overwhelmed?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8c3RyZXNzfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'Who has made a big impact on your life, and how?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1510901340205-7769c0c19954?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What life advice would you give your younger self?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1553444521-35aa268115f9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTd8fHlvdW5nJTIwc2VsZnxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What do you wish you knew about life when you were younger?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1504375536905-5f505fe2cc47?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What book or movie has inspired you in your life, and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1156&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What are some changes you would like to make in your life that would give you more time, energy, or peace?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1556228308-f6e92d757b1c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'Who is a person you admire, and why?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/3768140/pexels-photo-3768140.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What was a hardship you went through, and what did you learn from it?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1604763831872-e63aa85fcaab?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            "If you didn't have to worry about money or people's opinions, what would you do with your life?",
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1503293962593-47247718a17a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=869&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What was your childhood dream and what happened to it?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1446941303752-a64bb1048d54?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=580&q=80',
          old_category: 'Childhood',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is a book you wish someone would write, and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1579293676244-953f569610cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'What is the next thing you want to learn and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'If your house burned to the ground, what are the top things you would want to save (excluding people and pets), and why?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/1596882/pexels-photo-1596882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What is a meaningful way to show love for someone else?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1540411003967-af56b79be677?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Love/ Marriage',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'If you could ask your favorite star, athlete, or celebrity a question, what would it be, and why do you want to know?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1597216168116-3f910c143a6d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=549&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Do you have a fear stopping you from achieving your goals? Why or why not?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/3958821/pexels-photo-3958821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'Share a few ways you continue to learn and grow.',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/5037072/pexels-photo-5037072.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'If you were to write a book, what would it be about and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1516182823370-7a5fa91445c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What was something you read, heard, or saw that inspired you, and how?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/1031588/pexels-photo-1031588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'What is your dream life and why?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1476673661721-ee798b115c3f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Describe a place you once visited. Would you like to go back? Why or why not?  The last postcard, letter, or personal email you received, and start a story with the first sentence.\r\n',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1607057937148-cd6b51330ab1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1173&q=80',
          old_category: 'Adventure',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'In what ways has the world changed since your childhood days?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=465&q=80',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'What is it that makes you who you are?',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/8841296/pexels-photo-8841296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What is a fond memory of something that happened at school?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1533222535026-754c501569dd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          old_category: 'Growing Up',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Describe a memorable experience you had with your family this year.',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1545622783-b3e021430fee?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1168&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Write about something new that you tried recently and share what the experience was like.',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/834897/pexels-photo-834897.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            "Write about an item you have that isn't expensive, but means a lot to you.",
          category_id: 2,
          image:
            'https://images.pexels.com/photos/8848776/pexels-photo-8848776.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What about something you read, heard, or saw that inspired you, and describe what it meant to you.',
          category_id: 2,
          image:
            'https://images.pexels.com/photos/3794188/pexels-photo-3794188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What is something you hope the younger generations could learn from you?',
          category_id: 2,
          image:
            'https://images.unsplash.com/photo-1528717351976-69e7f0c4cfa2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: "What's a goal you want to achieve, and why?",
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1510925758641-869d353cecc7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is a short-term goal you have and how do you plan to achieve it?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=868&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give someone to help them achieve their short-term goals?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1533115149875-0a1c8612f726?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What is a long-term goal you have and how do you plan to achieve it?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What do you want to achieve this year and how do you plan to achieve it?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=872&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What is a habit you want to create, and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/3076516/pexels-photo-3076516.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Share an experience where you pushed past your fears to achieve your goals?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1570050785780-3c79854c7813?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=410&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'If you could be doing anything with your life right now, what would it be, and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/1918160/pexels-photo-1918160.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What is a skill, talent, or quality that you possess, and how does it help you in life?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/6270272/pexels-photo-6270272.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'What are some of your priorities in life, and why?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1538045698727-ac45d4365100?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give someone to help them achieve their goals?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1562217180-021f74991332?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What goal would you like to achieve in the next five years, and why?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=773&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is a goal you achieved and why was it important to you?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give someone to help them achieve their goals?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1544819667-9bfc1de23d4e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Where do you see yourself in one year and how do you plan to achieve that?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1521316839910-80fb08ee95d6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Where do you see yourself in five years, and why is that important to you?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1590650467980-8eadfa86ff48?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Where do you see yourself in ten years, and why is that important to you?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'If you created a vision board right now, what would be on it, and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/3585031/pexels-photo-3585031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give to cultivate more self-confidence and self-belief?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1529392194318-44815fbaff59?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What gives you confidence, and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/3779427/pexels-photo-3779427.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'Name a skill you would love to learn, and why.',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1626784579980-db39c1a13aa9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=396&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What kind of person do you aspire to be, and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'Who is your role model, and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'Define what success means to you.',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/4148842/pexels-photo-4148842.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'Describe your ideal daily routine.',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1518057111178-44a106bad636?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=388&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'What are things you do to achieve your dreams?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1577253313708-cab167d2c474?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=838&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'If you could switch places with someone, who would it be and why?',
          category_id: 5,
          image:
            'https://images.unsplash.com/flagged/photo-1553642618-de0381320ff3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What have you sacrificed in order to achieve success, and how do you feel about it?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/4064177/pexels-photo-4064177.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is your first memory of achieving something memorable or special?',
          category_id: 5,
          image:
            'https://images.unsplash.com/flagged/photo-1561574718-d23d57d8dd96?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Describe the obstacles that are holding you back from achieving your goals.',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1602677416338-c4c916ad5590?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What were your childhood aspirations, and how have they changed over the years?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/5560536/pexels-photo-5560536.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'Describe an achievement you are proud of, and why.',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1585537647937-6797d374276a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is a goal you have in life, and how do you plan to achieve it?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1634224111525-7c631808aa61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fA%3D%3D&auto=format&fit=crop&w=400&q=60',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'If you had more time for yourself how would you spend it and why?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/8848791/pexels-photo-8848791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'When was the last time you took a risk, and how did it turn out?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1485443856970-7b0483a73963?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=921&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What strategies have worked for you to boost your confidence?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/4047042/pexels-photo-4047042.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is something you would like to learn if you went back to school?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1514355315815-2b64b0216b14?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'School',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'If your life story was made into a film, what would be a highlight, and why?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What is your one of your strengths and how has it helped you in life?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1657664066011-ed54a1be81d2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'If you could change one thing about yourself, what would it be, and why?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1495539406979-bf61750d38ad?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'How did your childhood inspire you to achieve success?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1513879392062-82c9a1d1c614?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=874&q=80',
          old_category: 'Childhood',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What do you consider a life well–lived, and why?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1542622475-904e18612fa1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What does a pinnacle of success look like to you?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=871&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give someone regarding their pursuit of success?',
          category_id: 5,
          image:
            'https://images.pexels.com/photos/6283215/pexels-photo-6283215.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share some techniques that have helped you to build a new habit.',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1517971071642-34a2d3ecc9cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=388&q=80',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give someone to help them achieve their long-term goals?',
          category_id: 5,
          image:
            'https://images.unsplash.com/photo-1590402494562-4b788beb429e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Advice',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What coping strategies do you use to get through hard times?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/8865664/pexels-photo-8865664.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What stresses are in your life now, and how do you handle them?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What changes are needed in your life, and what are your plans to address them?',
          category_id: 4,
          image:
            'https://images.unsplash.com/uploads/14122810486321888a497/1b0cc699?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=871&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'How do you handle difficult emotions?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'What helps you stay focused or motivated?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1543604055-dede4512686d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What do you appreciate the most about your life, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3826672/pexels-photo-3826672.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What are some ways you show your self-love?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1599847971294-0a4e3c53cbfc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=435&q=80',
          old_category: 'Love/ Marriage',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What strategies do you use to practice mindfulness?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What is that one thing you wish you could redo in life, and why?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1578088060994-08c86dee9602?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1332&q=80',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'Describe your perfect day in detail',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1486591038957-19e7c73bdc41?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'What strategies do you use to overcome your fears?',
          category_id: 4,
          image:
            'https://images.unsplash.com/photo-1485459416579-6d3292a13a69?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What boundaries need to be placed so you can return to your well being?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6261100/pexels-photo-6261100.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What words of encouragement would you give someone to help them overcome their challenges?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7176324/pexels-photo-7176324.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'If you could relive your life, what event or moment would you change, and why?\n',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/1596882/pexels-photo-1596882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share what things excite you about the future, and why.',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            "Describe in detail something you would love to do, but you're not sure you can? \n",
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6932372/pexels-photo-6932372.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What does unconditional love and support mean to you?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7545452/pexels-photo-7545452.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Love/ Marriage',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'What would you want to be known for, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/36785/soldier-military-uniform-american.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What makes you feel powerful, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/5668526/pexels-photo-5668526.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'What makes you feel calm, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/321576/pexels-photo-321576.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'What makes you feel in control, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/2705755/pexels-photo-2705755.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'Describe the strategies you use to recharge.',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3865800/pexels-photo-3865800.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give to help someone step outside of their comfort zone to grow? ',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3761508/pexels-photo-3761508.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What made you feel loved and secure as a child?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/4609096/pexels-photo-4609096.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What advice would you give to a friend going through your situation?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/5543382/pexels-photo-5543382.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Describe in detail what you could you do to bring more peace into your life.\n',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3755761/pexels-photo-3755761.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'In what ways have you healed already?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/8391369/pexels-photo-8391369.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            "Write a letter to your grief explaining how it's helped and hurt you.",
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6980533/pexels-photo-6980533.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'In what ways can you show yourself grace and compassion during difficult moments?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/8963481/pexels-photo-8963481.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What important things have you learned about yourself in the past year?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/5905918/pexels-photo-5905918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            "Describe the things you can and can't control, and how they impact your life.\n",
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6360/people-woman-hand-desk-6360.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question: 'What makes you feel safe, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/853407/pexels-photo-853407.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Describe in detail what you wish others knew about you.',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/1820291/pexels-photo-1820291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'You are uniquely you. Share what you love about yourself.',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7155080/pexels-photo-7155080.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Describe in detail what is holding you back from achieving your dreams. \n',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/1226398/pexels-photo-1226398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Write about a childhood memory that has stuck with you.',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/1919030/pexels-photo-1919030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What do you want for your future, and how will you achieve it?',
          category_id: null,
          image:
            'https://images.pexels.com/photos/6256061/pexels-photo-6256061.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'Write a poem about your life now.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1597605953084-526402cea0ab?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=367&q=80',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Write a poem about your childhood.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/3780003/pexels-photo-3780003.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Compose a sonnet to the love of your life.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=773&q=80',
          old_category: 'Love/ Marriage',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'If Shakespeare were to write a play about your life, what would it be?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/6899938/pexels-photo-6899938.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Write a short story about your teenage years.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/7005399/pexels-photo-7005399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Growing Up',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Write a poem about your college experience.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/7606074/pexels-photo-7606074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'College',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Compose a sonnet about your Mother.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1514925312285-7a2c94c2c095?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
          old_category: 'Family',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'Who are your writing inspirations, and why?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/3769013/pexels-photo-3769013.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'What is your writing style, and why?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1522881451255-f59ad836fdfb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1272&q=80',
          old_category: 'General',
          priority: null,
        },
        {
          id: null,
          prompt_question:
            'What aspects of your writing are you looking to improve, and why?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1550592704-6c76defa9985?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Write a story about your life in the year 2300. What does the world look like?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Write a story set in medieval times.What happens?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5030527/pexels-photo-5030527.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What would today look like if it could unfold perfectly?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6793972/pexels-photo-6793972.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Describe the strategies you use to make yourself feel safe',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6098057/pexels-photo-6098057.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What changes would you like to make in your life and how will they help you?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3791617/pexels-photo-3791617.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'In what ways have people shown you unconditional love?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7686256/pexels-photo-7686256.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Friendship',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Who are some people that taught you about unconditional love when you were at your lowest point?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7476284/pexels-photo-7476284.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Love/ Marriage',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'If you could change one thing about your life, what would it be and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/9799929/pexels-photo-9799929.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'What is one thing that always makes your day better, and why?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3094230/pexels-photo-3094230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What have you learned about yourself over the years?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6417918/pexels-photo-6417918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What have you learnt about life over the years, and how have you benefited?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/4144526/pexels-photo-4144526.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What aspects of your life have changed because of your pain and healing journey?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7699083/pexels-photo-7699083.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Describe what you have learned from pain or disappointments in life?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/3801394/pexels-photo-3801394.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What strategies do you employ to bring peace and joy into your life?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/7365442/pexels-photo-7365442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            "What can you do today that you didn't think was possible a year ago?",
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6463625/pexels-photo-6463625.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Share your strategies to maintain balance in your life.',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/6170653/pexels-photo-6170653.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question: 'What were your career highlights this year?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/4623507/pexels-photo-4623507.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Career',
          priority: 'P0',
        },
        {
          id: null,
          prompt_question:
            'Knowing what you know now, what advice would you give to yourself at the start of 2021?',
          category_id: 4,
          image:
            'https://images.pexels.com/photos/4492051/pexels-photo-4492051.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Advice',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Romanticize a day in your life by writing about it in the style of Shakespeare.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/14413791/pexels-photo-14413791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          id: null,
          prompt_question:
            'Write about your surroundings in as much detail. Then, build a story.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/14413791/pexels-photo-14413791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Write a picture story. Start with any photo, then write as much about it as you can. Then, repeat the process.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/1942489/pexels-photo-1942489.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          id: null,
          prompt_question:
            'Use your writing to make a “how-to” guide sharing what to do and how to do it',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5668863/pexels-photo-5668863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          id: null,
          prompt_question: 'Write a short story about your summers as a child.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/61129/pexels-photo-61129.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Reflect on a memory of you growing up, but told in the third-person point of view. How does this point of view bring light to anything new from your memory?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/1119981/pexels-photo-1119981.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Compose a love letter to your crush, love of your life, or future spouse. What would you say?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/10660567/pexels-photo-10660567.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Love/ Marriage',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What inspirations or practices help you improve your writing? How do they help?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Recall an important memory from your childhood and tell it from the perspective of someone else who was present.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5637746/pexels-photo-5637746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'If you were to write a music album, what would it be about and why?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/3007347/pexels-photo-3007347.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Retell your childhood experiences set inside one of your favorite stories. What story setting would you choose and why?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/1741230/pexels-photo-1741230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Describe a meaningful piece of furniture in your childhood home. What made it so special?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/7195544/pexels-photo-7195544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'What would the theme of your memoir be and why?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1519682337058-a94d519337bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'What would you want others to gain from your memoir when reading it, and why?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1616061098842-e5b18be81f5a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Craft a love story about your parents or loved ones, starting from when they met to where they are now.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/2055225/pexels-photo-2055225.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Love/ Marriage',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Retell a memorable vacation story as a news story. Use the memory title as an attention-grabbing headline and continue!',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5599688/pexels-photo-5599688.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Recreation',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Write a narrative story from the perspective of your pet about a day in their life.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5256134/pexels-photo-5256134.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'P3',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Write about a memorable meal from one of your travels in the form of a food or restaurant review. What rating would you give and why?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/872835/pexels-photo-872835.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Recreation',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Challenge yourself to craft a haiku about a place that feels like home to you. Then, reflect on the writing process and the poem itself.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/7188691/pexels-photo-7188691.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Tell the tale of the first time you succeeded in making money in the form of a speech.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5899195/pexels-photo-5899195.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Reflect on your first breakup and how it affected you in the form of a breakup song. What insights did you gain?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/5699846/pexels-photo-5699846.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Love/ Marriage',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'Consider your life values and principles. Draft your personal mission statement and describe how it reflects you.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/2351722/pexels-photo-2351722.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Life Reflection',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            "Looking back on your writing style and craft, how would you say you've improved since then?",
          category_id: 6,
          image:
            'https://images.pexels.com/photos/4476376/pexels-photo-4476376.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What physical object or family heirloom ties together your grandparents, your parents, and yourself? Describe this object in great detail, and what it has meant to generations of your family.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1485882318661-43c518feb279?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=887&q=80',
          old_category: 'Family',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            "Create a timeline of events depicting your life by using newspaper headlines. Try to focus on events that don't involve you directly, but connect them to the pivotal events in your life.",
          category_id: 6,
          image:
            'https://images.pexels.com/photos/4057766/pexels-photo-4057766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: 'Describe an instance when you felt deceived.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/4149070/pexels-photo-4149070.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Tell a tale you would never want your parents to read.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/2228580/pexels-photo-2228580.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Family',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'What would be the headline in a newspaper that best describes your life?',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1611287158944-8ea51f26e4fa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Discuss a book you cherished as a child. Use this as a springboard to talk about who you are right now.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1549737221-bef65e2604a6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'Childhood',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Write about an experience where the setting was your main antagonist.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1630161861535-b39e5635da68?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Compose a tale of "contemporary love" of your own.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/8791179/pexels-photo-8791179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'Love/ Marriage',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question: 'Write a piece using the 2nd person point of view.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/851213/pexels-photo-851213.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
        {
          id: null,
          prompt_question: 'Compose a 6-word memoir.',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/6238369/pexels-photo-6238369.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P3',
        },
        {
          id: null,
          prompt_question:
            'Write an article that is mostly about your hometown.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1607537670164-a9bfae0a8df1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
          old_category: 'General',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question:
            'Write a brief tale about your first day in school. What specific details do you recall?',
          category_id: 6,
          image:
            'https://images.pexels.com/photos/8500283/pexels-photo-8500283.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'School',
          priority: 'P1',
        },
        {
          id: null,
          prompt_question:
            'What was an embarrassing memory you have? Write about it but from the perspective of a positive comedy.',
          category_id: 6,
          image:
            'https://images.unsplash.com/photo-1524117074681-31bd4de22ad3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=580&q=80',
          old_category: 'Unusual Experiences',
          priority: 'P2',
        },
        {
          id: null,
          prompt_question: "Write a poem about common dreams you've had. ",
          category_id: 6,
          image:
            'https://images.pexels.com/photos/914910/pexels-photo-914910.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          old_category: 'General',
          priority: 'P4',
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('prompt', null, {});
  },
};
