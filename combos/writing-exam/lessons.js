window.WRITING_LESSONS = {
connectorRows:[
 ['Opinión','In my opinion · It seems to me that · As far as I understand · It seems likely that','In my opinion, this is a good idea.'],
 ['Secuencia','Firstly · Secondly · Then · Afterwards · Previously · Lastly','Firstly, read the question. Then, make a plan.'],
 ['Añadir','In addition · Furthermore · Additionally · It is also worth noting that','The room is bright. In addition, it is comfortable.'],
 ['Similitud','Equally · Likewise · In the same way · Similarly','My sister likes reading. Similarly, I enjoy reading.'],
 ['Énfasis','Above all · Most importantly · In particular','Above all, we should protect children.'],
 ['Ejemplo y reformulación','For instance · Such as · In other words','We can learn online. For instance, we can use a dictionary app.'],
 ['Fuente y asunto','According to · As revealed by · Concerning this','According to the teacher, the exam is on Monday.'],
 ['Contraste','However · Nevertheless · Despite this · On the contrary · Whereas','The film was long. However, I liked it.'],
 ['Consecuencia','Therefore · Consequently','It was raining. Therefore, we stayed at home.'],
 ['Conclusión','In conclusion · To sum up · Overall · On the whole · In the grand scheme of things','In conclusion, I recommend this book.']
],
grammarRows:[
 ['Sujeto + BE','I am; you/we/they are; he/she/it is.','She is kind. People are different.','La edad también usa BE: She is 20 years old.'],
 ['HAVE / HAS','I/you/we/they have; he/she/it has.','My sister has brown eyes.','Have es posesión; no se usa para la edad.'],
 ['Pronombres','he → him / his; she → her / her; they → them / their','I like spending time with her.','Después de with, him/her/them. Antes de un nombre, my/his/her/their.'],
 ['There is / are','There is + singular; There are + plural.','There is a bed. There are two chairs.','No uses have para traducir «hay».'],
 ['Present simple','He/she/it + -s/-es/-ies; otros sujetos, verbo base.','The film talks about love. They watch films.','La -s va en el verbo de tercera persona singular.'],
 ['Modales','Can / should / must + verbo base sin to.','We should protect children. Students can learn.','No: should to protect, ni she can learns.'],
 ['Past simple','Yesterday, I watched the film. I went to the cinema.','I did not watch it.','Did ya marca pasado: después, verbo base.'],
 ['Oración completa','Sujeto + verbo + complemento. Because + sujeto + verbo.','In my opinion, it is useful because it is simple.','No: In my opinion is useful; because is simple.'],
 ['Adjetivo y recomendación','A very nice person. I recommend this book to everyone.','The book is interesting. I am interested in the book.','Adjetivo antes del nombre; interesting describe la cosa, interested a quien siente interés.']
],
roomTemplate:'My room is [adjetivo] but [adjetivo]. There is a [objeto], a [objeto] and a [objeto]. Next to the [objeto], there is a [objeto]. I have some [cosas en plural] on my [objeto]. My room is [adjetivo] and I like spending time there because it is [adjetivo].',
personTemplate:'I want to describe my [relación]. [He/She] is [edad] years old and [he/she] lives in [lugar]. [He/She] has [pelo] and [ojos]. [He/She] is [adjetivo] and [adjetivo]. In [his/her] free time, [he/she] likes [acción -ing]. I like spending time with [him/her] because [motivo: sujeto + verbo].',
roomExample:'My room is small but comfortable. There is a bed, a desk and a wardrobe. Next to the bed, there is a small table. I have some books and photos on my desk. My room is well-kept and I like spending time there because it is quiet.',
personExample:'I want to describe my sister. She is twenty years old and she lives in Madrid. She has long brown hair and brown eyes. She is friendly and funny. In her free time, she likes listening to music. I like spending time with her because she always makes me laugh.',
essay:[
 'Nowadays, many people have different opinions about {topic}. Some people are in favour of this idea, while others are against it. In my opinion, {position}. There are two main reasons for my opinion.',
 'Firstly, {reason1}. For instance, {example}. This is important because {explanation}. In addition, {reason2}.',
 'However, I understand that not everyone agrees with me. Some people think that {counter}. I understand this point of view, but I believe that {reply}.',
 'In conclusion, I think that {restatement}. Above all, we should {solution}. In this way, we can try to find a solution that is fair for everyone.'
],
slots:[
 ['topic','Tema','Nombre o acción en -ing · banning phones in schools'],
 ['position','Mi opinión','Frase completa · schools should not ban phones'],
 ['reason1','Razón 1','Frase completa · students can learn with phones'],
 ['example','Ejemplo','Situación concreta · they can use a dictionary app'],
 ['explanation','Por qué importa','Frase completa · they sometimes need help with English'],
 ['reason2','Razón 2','Otra razón diferente · students can contact their parents'],
 ['counter','Opinión contraria','Frase completa · phones distract students'],
 ['reply','Respuesta','Frase completa · teachers can set clear rules'],
 ['restatement','Postura final','Frase completa · a complete ban is not necessary'],
 ['solution','Solución','Verbo base sin to · set clear rules']
],
topics:[
 {title:'Should politicians be able to censor people’s opinions?',topic:"allowing politicians to censor people's opinions",position:'politicians should not have the power to censor opinions',reason1:'people need to be able to express their ideas freely',example:'citizens must be able to criticise the government when they disagree',explanation:'people can help improve society if they speak freely',reason2:'politicians could use censorship to hide their own mistakes',counter:'censorship can stop dangerous messages',reply:'laws can protect people without stopping ordinary opinions',restatement:'politicians should not decide which opinions people can express',solution:'protect free speech and act against real threats'},
 {title:'Should we ban social media for everyone under the age of 18?',topic:'banning social media for people under eighteen',position:'social media should not be banned for all young people',reason1:'teenagers can use social media to learn and communicate',example:'they can share school notes with their classmates',explanation:'young people sometimes need help outside school',reason2:'a ban could make it more difficult to contact friends',counter:'social media can be dangerous for children',reply:'parents can set limits and schools can teach safe habits',restatement:'a complete ban is not the best option',solution:'teach young people how to use social media safely'},
 {title:'Should AI be banned across all levels of education?',topic:'banning AI at all levels of education',position:'AI should not be banned in all schools and universities',reason1:'students can use AI to understand difficult topics',example:'a student can ask for a simpler explanation of a problem',explanation:'some students need more time and help when they study',reason2:'teachers can use AI to prepare classroom activities',counter:'students may use AI to copy their homework',reply:'teachers can set clear rules and check what students learn',restatement:'a complete ban on AI is not necessary',solution:'teach students to use AI in a responsible way'},
 {title:'Should schools ban mobile phones?',topic:'banning mobile phones in schools',position:'schools should not ban phones completely',reason1:'phones can be useful tools for students',example:'students can use an online dictionary in English class',explanation:'they sometimes need help understanding a difficult word',reason2:'students may need to contact their parents in an emergency',counter:'phones can distract students in class',reply:'teachers can tell students when they are allowed to use phones',restatement:'a complete ban on phones is not necessary',solution:'set clear rules for phone use at school'}
],
definitionPrompts:[
 ['What are the two conditions a paragraph should meet?','A paragraph should focus on one main idea and contain several sentences that develop that idea. It should normally be at least three or four lines long. An essay or review should have an introduction, body and conclusion.'],
 ['What does “well-kept” mean and what does it describe?','Clean, tidy and in good condition. It describes a place or object, such as a room, house or garden.'],
 ['Name and define three useful words for reviewing books.','Plot: the main events in a story. Setting: the time and place of a story. Character: a person or figure in a story.'],
 ['Name and define four positive and four negative adjectives.','Positive: enjoyable (gives you pleasure), engaging (keeps your attention), moving (makes you feel strong emotions), well-written (written clearly and effectively). Negative: boring (not interesting), confusing (difficult to understand), predictable (easy to predict), disappointing (not as good as expected).']
],
mockConnectors:[
 ['________, online classes can be useful.','In my opinion',['Personally','From my point of view','To my mind']],
 ['The final paragraph helps us ________ the main ideas.','to sum up',['sum up','to summarise','summarise','to summarize','summarize']],
 ['________ what the teacher said, the test is on Monday.','According to',['Based on']],
 ['The weather is bad. ________, we cannot play outside.','Therefore',['Consequently','As a result','For this reason']],
 ['The book was long. ________, it was enjoyable.','However',['Nevertheless','Despite this','Even so','Nonetheless']],
 ['________, I recommend this story.','In conclusion',['Overall','To sum up','On the whole']],
 ['He missed the bus. ________, he arrived late.','Consequently',['Therefore','As a result','For this reason']],
 ['The film is not boring. ________, it is very exciting.','On the contrary',['In fact','Quite the opposite']],
 ['My friend likes reading. ________, I enjoy reading.','Similarly',['Likewise','In the same way','Equally']],
 ['________, we need to listen to other people.','Above all',['Most importantly','First and foremost']]
]
};
