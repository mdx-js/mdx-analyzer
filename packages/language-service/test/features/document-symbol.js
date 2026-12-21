import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {create, createTestService} from '../test-utils.js'

describe('document symbol', () => {
  test('ATX', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading 1.1',
      '',
      'paragraph text.',
      '',
      '# Heading 1.2',
      '',
      'paragraph text.',
      '',
      '## Heading 2.1',
      '',
      'paragraph text.',
      '',
      '## Heading 2.2',
      '',
      'paragraph text.',
      '',
      '### Heading 3.1',
      '',
      'paragraph text.',
      '',
      '### Heading 3.2',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.1',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.2',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.1',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.2',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.1',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.2',
      '',
      'paragraph text.',
      ''
    ])

    const result = ls.provideDocumentSymbol(document)
    assert.deepEqual(result, [
      {
        kind: 15,
        name: 'Heading 1.1',
        range: {
          end: {character: 0, line: 3},
          start: {character: 0, line: 0}
        },
        selectionRange: {
          end: {character: 13, line: 0},
          start: {character: 2, line: 0}
        }
      },
      {
        children: [
          {
            kind: 15,
            name: 'Heading 2.1',
            range: {
              end: {character: 0, line: 11},
              start: {character: 0, line: 8}
            },
            selectionRange: {
              end: {character: 14, line: 8},
              start: {character: 3, line: 8}
            }
          },
          {
            children: [
              {
                kind: 15,
                name: 'Heading 3.1',
                range: {
                  end: {character: 0, line: 19},
                  start: {character: 0, line: 16}
                },
                selectionRange: {
                  end: {character: 15, line: 16},
                  start: {character: 4, line: 16}
                }
              },
              {
                children: [
                  {
                    kind: 15,
                    name: 'Heading 4.1',
                    range: {
                      end: {character: 0, line: 27},
                      start: {character: 0, line: 24}
                    },
                    selectionRange: {
                      end: {character: 16, line: 24},
                      start: {character: 5, line: 24}
                    }
                  },
                  {
                    children: [
                      {
                        kind: 15,
                        name: 'Heading 5.1',
                        range: {
                          end: {character: 0, line: 35},
                          start: {character: 0, line: 32}
                        },
                        selectionRange: {
                          end: {character: 17, line: 32},
                          start: {character: 6, line: 32}
                        }
                      },
                      {
                        children: [
                          {
                            kind: 15,
                            name: 'Heading 6.1',
                            range: {
                              end: {character: 0, line: 43},
                              start: {character: 0, line: 40}
                            },
                            selectionRange: {
                              end: {character: 18, line: 40},
                              start: {character: 7, line: 40}
                            }
                          },
                          {
                            kind: 15,
                            name: 'Heading 6.2',
                            range: {
                              end: {character: 0, line: 47},
                              start: {character: 0, line: 44}
                            },
                            selectionRange: {
                              end: {character: 18, line: 44},
                              start: {character: 7, line: 44}
                            }
                          }
                        ],
                        kind: 15,
                        name: 'Heading 5.2',
                        range: {
                          end: {character: 0, line: 47},
                          start: {character: 0, line: 36}
                        },
                        selectionRange: {
                          end: {character: 17, line: 36},
                          start: {character: 6, line: 36}
                        }
                      }
                    ],
                    kind: 15,
                    name: 'Heading 4.2',
                    range: {
                      end: {character: 0, line: 47},
                      start: {character: 0, line: 28}
                    },
                    selectionRange: {
                      end: {character: 16, line: 28},
                      start: {character: 5, line: 28}
                    }
                  }
                ],
                kind: 15,
                name: 'Heading 3.2',
                range: {
                  end: {character: 0, line: 47},
                  start: {character: 0, line: 20}
                },
                selectionRange: {
                  end: {character: 15, line: 20},
                  start: {character: 4, line: 20}
                }
              }
            ],
            kind: 15,
            name: 'Heading 2.2',
            range: {
              end: {character: 0, line: 47},
              start: {character: 0, line: 12}
            },
            selectionRange: {
              end: {character: 14, line: 12},
              start: {character: 3, line: 12}
            }
          }
        ],
        kind: 15,
        name: 'Heading 1.2',
        range: {
          end: {character: 0, line: 47},
          start: {character: 0, line: 4}
        },
        selectionRange: {
          end: {character: 13, line: 4},
          start: {character: 2, line: 4}
        }
      }
    ])
  })

  test('setext', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      'Heading 1.1',
      '===',
      '',
      'paragraph text.',
      '',
      'Heading 1.2',
      '===',
      '',
      'paragraph text.',
      '',
      'Heading 2.1',
      '---',
      '',
      'paragraph text.',
      '',
      'Heading 2.2',
      '---',
      '',
      'paragraph text.',
      '',
      '### Heading 3.1',
      '',
      'paragraph text.',
      '',
      '### Heading 3.2',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.1',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.2',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.1',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.2',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.1',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.2',
      '',
      'paragraph text.',
      ''
    ])

    const result = ls.provideDocumentSymbol(document)
    assert.deepEqual(result, [
      {
        kind: 15,
        name: 'Heading 1.1',
        range: {
          end: {character: 0, line: 4},
          start: {character: 0, line: 0}
        },
        selectionRange: {
          end: {character: 11, line: 0},
          start: {character: 0, line: 0}
        }
      },
      {
        children: [
          {
            kind: 15,
            name: 'Heading 2.1',
            range: {
              end: {character: 0, line: 14},
              start: {character: 0, line: 10}
            },
            selectionRange: {
              end: {character: 11, line: 10},
              start: {character: 0, line: 10}
            }
          },
          {
            children: [
              {
                kind: 15,
                name: 'Heading 3.1',
                range: {
                  end: {character: 0, line: 23},
                  start: {character: 0, line: 20}
                },
                selectionRange: {
                  end: {character: 15, line: 20},
                  start: {character: 4, line: 20}
                }
              },
              {
                children: [
                  {
                    kind: 15,
                    name: 'Heading 4.1',
                    range: {
                      end: {character: 0, line: 31},
                      start: {character: 0, line: 28}
                    },
                    selectionRange: {
                      end: {character: 16, line: 28},
                      start: {character: 5, line: 28}
                    }
                  },
                  {
                    children: [
                      {
                        kind: 15,
                        name: 'Heading 5.1',
                        range: {
                          end: {character: 0, line: 39},
                          start: {character: 0, line: 36}
                        },
                        selectionRange: {
                          end: {character: 17, line: 36},
                          start: {character: 6, line: 36}
                        }
                      },
                      {
                        children: [
                          {
                            kind: 15,
                            name: 'Heading 6.1',
                            range: {
                              end: {character: 0, line: 47},
                              start: {character: 0, line: 44}
                            },
                            selectionRange: {
                              end: {character: 18, line: 44},
                              start: {character: 7, line: 44}
                            }
                          },
                          {
                            kind: 15,
                            name: 'Heading 6.2',
                            range: {
                              end: {character: 0, line: 51},
                              start: {character: 0, line: 48}
                            },
                            selectionRange: {
                              end: {character: 18, line: 48},
                              start: {character: 7, line: 48}
                            }
                          }
                        ],
                        kind: 15,
                        name: 'Heading 5.2',
                        range: {
                          end: {character: 0, line: 51},
                          start: {character: 0, line: 40}
                        },
                        selectionRange: {
                          end: {character: 17, line: 40},
                          start: {character: 6, line: 40}
                        }
                      }
                    ],
                    kind: 15,
                    name: 'Heading 4.2',
                    range: {
                      end: {character: 0, line: 51},
                      start: {character: 0, line: 32}
                    },
                    selectionRange: {
                      end: {character: 16, line: 32},
                      start: {character: 5, line: 32}
                    }
                  }
                ],
                kind: 15,
                name: 'Heading 3.2',
                range: {
                  end: {character: 0, line: 51},
                  start: {character: 0, line: 24}
                },
                selectionRange: {
                  end: {character: 15, line: 24},
                  start: {character: 4, line: 24}
                }
              }
            ],
            kind: 15,
            name: 'Heading 2.2',
            range: {
              end: {character: 0, line: 51},
              start: {character: 0, line: 15}
            },
            selectionRange: {
              end: {character: 11, line: 15},
              start: {character: 0, line: 15}
            }
          }
        ],
        kind: 15,
        name: 'Heading 1.2',
        range: {
          end: {character: 0, line: 51},
          start: {character: 0, line: 5}
        },
        selectionRange: {
          end: {character: 11, line: 5},
          start: {character: 0, line: 5}
        }
      }
    ])
  })
})
