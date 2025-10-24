const { expect } = require('chai')
const userController = require('../src/controllers/user')
const db = require('../src/dbClient')

describe('User', () => {
  
  beforeEach(() => {
    // Clean DB before each test
    db.flushdb()
  })

  describe('Create', () => {

    it('create a new user', (done) => {
      const user = {
        username: 'jsmith',
        firstname: 'John',
        lastname: 'Smith'
      }
      userController.create(user, (err, result) => {
        expect(err).to.be.equal(null)
        expect(result).to.be.equal('OK')
        done()
      })
    })

    it('passing wrong user parameters', (done) => {
      const user = {
        firstname: 'John',
        lastname: 'Smith'
      }
      userController.create(user, (err, result) => {
        expect(err).to.not.be.equal(null)
        expect(result).to.be.equal(null)
        done()
      })
    })
  })

  describe('Get', () => {
    
    it('get a user by username', (done) => {
      const user = {
        username: 'mjohnson',
        firstname: 'Michael',
        lastname: 'Johnson'
      }
      // 1. First, create a user to make this unit test independent from the others
      userController.create(user, (err, ) => {
        expect(err).to.be.null
        // 2. Then, check if the result of the get method is correct
        userController.get(user.username, (err, data) => {  // Changed result to data
          expect(err).to.be.null
          expect(data).to.not.be.null
          expect(data.firstname).to.equal('Michael')
          expect(data.lastname).to.equal('Johnson')
          done()
        })
      })
    })

    it('cannot get a user when it does not exist', (done) => {
      // Check with any invalid user
      userController.get('nonexistentuser', (err, data) => {  // Changed result to data
        expect(err).to.be.null
        expect(data).to.be.null
        done()
      })
    })

  })
})