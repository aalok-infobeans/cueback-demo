/* eslint-disable import/no-unresolved */
const rake = require('node-rake');
const rakeModified = require('rapid-automated-keyword-extraction').default;
const LdaTopicModel = require('lda-topic-model');
const lda = require('lda');
const deasyncPromise = require('deasync-promise');
const keywordExtractor = require('keyword-extractor');
const {
  EnglishTokenizer,
  KeywordExtractor,
} = require('@agtabesh/keyword-extractor');
const deepKeywords = require('deep-keywords');
const englishStopwords = require('stopwords').english;

const BaseUseCase = require('../../../BaseUseCase');

module.exports = class GetTagsUseCase extends BaseUseCase {
  constructor(request, response) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetTagsUseCase.js',
    });
  }

  validate() {
    // const { body } = this.request;
  }

  deepKeywordsTest(text) {
    return deepKeywords.text(text);
  }

  rakeTest(text) {
    return rake.generate(text, englishStopwords);
  }

  tfIDFKeywordExtractorTest(text) {
    const documents = [text];
    const tokenizer = new EnglishTokenizer();
    const tfIDFKeywordExtractor = new KeywordExtractor();
    tfIDFKeywordExtractor.setTokenizer(tokenizer);

    documents.forEach((content, i) => {
      tfIDFKeywordExtractor.addDocument(i, content);
    });

    const randomDocument =
      documents[Math.floor(Math.random() * documents.length)];
    const keywords = tfIDFKeywordExtractor.extractKeywords(randomDocument, {
      sortByScore: true,
      limit: 10,
    });

    return keywords;
  }

  modifiedRakeTest(text) {
    return deasyncPromise(rakeModified(text, './assets/stopwords.txt'));
  }

  keywordExtractorTest(text) {
    return keywordExtractor.extract(text, {
      language: 'english',
      remove_digits: true,
      return_changed_case: true,
      remove_duplicates: true,
    });
  }

  removeStopwords(str) {
    const res = [];
    const words = str.split(' ');
    for (let i = 0; i < words.length; i += 1) {
      const wordClean = words[i].split('.').join('');
      if (!englishStopwords.includes(wordClean)) {
        res.push(wordClean);
      }
    }
    return res.join(' ');
  }

  ldaTest(text) {
    // Extract sentences.
    const documents = text.match(/[^.!?]+[.!?]+/g);

    // Run LDA to get terms for 2 topics (5 terms each).
    return lda(documents, 1, 5, null, null, null, 123);
  }

  ldaTopicModelTest(text) {
    const document = [
      {
        id: '1',
        text,
      },
    ];

    const options = {
      displayingStopwords: false,
      language: 'en',
      numberTopics: 2,
      sweeps: 100,
      stem: false,
    };

    const ldaTopicModel = new LdaTopicModel(
      options,
      document,
      englishStopwords
    );
    return ldaTopicModel.getTopicWords();
  }

  async execute() {
    try {
      const { body } = this.request;
      const memoryText = body.text;
      const memoryTextWithoutStopwords = this.removeStopwords(memoryText);
      const keyWordData = {
        rake: this.rakeTest(memoryText),
        // modifiedRake: modifiedRakeResult,
        keywordExtractor: this.keywordExtractorTest(memoryText),
        TFIDF: this.tfIDFKeywordExtractorTest(memoryTextWithoutStopwords),
        deepKeywords: this.deepKeywordsTest(memoryTextWithoutStopwords),
        ldaTopicModel: this.ldaTopicModelTest(memoryText),
        lda: this.ldaTest(memoryText),
      };

      return { data: keyWordData, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error('Error occurred in GetAccountUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetTagsUseCase(request, response);
    return useCase;
  }
};
