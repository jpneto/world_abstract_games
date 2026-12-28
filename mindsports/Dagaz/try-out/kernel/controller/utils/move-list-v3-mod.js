(function() {

function MoveList(board) {
  this.board    = board;
  this.moves    = board.moves;
  this.level    = 0;
  this.position = null;
  this.stops    = null;
}

Dagaz.Model.getMoveList = function(board) {
  board.generate();
  return new MoveList(board);
}

MoveList.prototype.isPassForced = function() {
  return (this.moves.length == 1) && this.moves[0].isPass();
}

MoveList.prototype.isEmpty = function() {
  return this.moves.length == 0;
}

var getMaxPart = function(move) {
  return _.chain(move.actions)
   .map(function(action) {
        return action[3];
    }).push(-1).max().value();
}

MoveList.prototype.getMoves = function() {
  var result = _.filter(this.moves, function(move) {
     return getMaxPart(move) < this.level + 1;
  }, this);
  result = _.uniq(result, false, function(move) {
     return move.toString();
  });
  return result;
}

MoveList.prototype.isDone = function() {
  var result = _.filter(this.moves, function(move) {
     return getMaxPart(move) >= this.level + 1;
  }, this).length == 0;
  return result;
}

MoveList.prototype.canPass = function() {
  var result = _.chain(this.moves).map(getMaxPart).min().value() <= this.level;
  return result;
}

MoveList.prototype.getActions = function(move) {
  return _.filter(move.actions, function(action) {
     return action[3] == this.level + 1;
  }, this);
}

var isMove = function(action) {
  return (action[0] !== null) && (action[1] !== null);
}

var isNoMove = function(action) {
  return (action[0] === null) || (action[1] === null);
}

var isDrop = function(action) {
  return (action[0] === null) && (action[1] !== null);
}

var isCapturing = function(action) {
  return (action[0] !== null) && (action[1] === null);
}

MoveList.prototype.getMoveActions = function(move) {
  var result = [];
  var actions = this.getActions(move);
  for (var i = 0; i < actions.length; i++) {
      if (actions[i][1] !== null) {
          if (actions[i][0] !== null) {
              result.push(actions[i]);
          }
          break;
      }
  }
  return result;
}

MoveList.prototype.getTargets = function() {
  var result = [];
  if (this.position !== null) {
      _.each(this.moves, function(move) {
          var actions = this.getMoveActions(move);
          if ((actions.length > 0) && (_.indexOf(actions[0][0], this.position) >= 0)) {
              result.push(actions[0][1][0]);
          }
      }, this);
  }
  result = _.uniq(result);
  return result;
}

MoveList.prototype.getStarts = function() {
  var result = [];
  _.each(this.moves, function(move) {
      var actions = this.getMoveActions(move);
      if (actions.length > 0) {
          result.push(actions[0][0][0]);
      }
  }, this);
  result = _.uniq(_.union(result, this.getCaptures()));
  return result;
}

MoveList.prototype.getStops = function() {
  if (this.stops !== null) {
      return this.stops;
  }
  var result = this.getTargets();
  _.each(this.moves, function(move) {
      var actions = this.getMoveActions(move);
      if ((actions.length == 0) || (actions[0][0].length > 1) || (actions[0][1].length > 1)) {
          _.chain(this.getActions(move))
           .filter(isNoMove)
           .each(function(action) {
                if (action[0] !== null) {
                    _.each(action[0], function(pos) {
                        result.push(pos);
                    });
                }
                if (action[1] !== null) {
                    _.each(action[1], function(pos) {
                        result.push(pos);
                    });
                }
            });
      }
  }, this);
  if (Dagaz.Model.smartFrom || Dagaz.Model.smartTo) {
      var positions = [];
      var canPass   = this.canPass();
      _.each(this.moves, function(move) {
            var actions = _.filter(this.getActions(move), isMove);
            if (!canPass && (actions.length > 0) && (actions[0][0].length == 1) && Dagaz.Model.smartFrom) {
                positions.push(actions[0][0][0]);
            }
            if ((actions.length > 0) && (actions[0][1].length == 1) && Dagaz.Model.smartTo) {
                positions.push(actions[0][1][0]);
            }
      }, this);
      positions = _.countBy(positions, _.identity);
      _.each(_.keys(positions), function(pos) {
            if (positions[pos] == 1) {
                result.push(+pos);
            }
      });
  }
  result = _.uniq(result);
  this.stops = result;
  return result;
}

MoveList.prototype.getCaptures = function() {
  var result = [];
  _.each(this.moves, function(move) {
      var actions = this.getMoveActions(move);
      if (((actions.length > 0) && (_.indexOf(actions[0][0], this.position) >= 0)) ||
          ((actions.length == 0) && (this.position === null))) {
          _.chain(this.getActions(move))
           .filter(isCapturing)
           .each(function(action) {
                _.each(action[0], function(pos) {
                    result.push(pos);
                });
            });
      }
      if ((this.position === null) && (actions.length > 0) && (actions[0][0] !== null) && (actions[0][1] !== null) && (actions[0][0][0] == actions[0][1][0])) {
          actions = this.getActions(move);
          if ((actions.length > 0) && (actions[0][0] !== null) && (actions[0][1] === null)) {
               result.push(actions[1][0][0]);
          }
      }
  }, this);
  result = _.uniq(result);
  return result;
}

MoveList.prototype.dumFilterGetDrops = function( action) {		//	EvZ: dummy filter
	return true;
}

MoveList.prototype.getDrops = function( filterGetDrops) {		//	EvZ: added (optional) custom filter
  var result = [];
  if (this.position === null) {
      this.filterGetDrops = (typeof filterGetDrops != "function") ? this.dumFilterGetDrops : filterGetDrops;	//	EvZ: define
      _.each(this.moves, function(move) {
          var actions = this.getMoveActions(move);
          if (actions.length == 0) {
              _.chain(this.getActions(move))
               .filter(isDrop)
               .filter( this.filterGetDrops)							//	EvZ: add filter
               .each(function(action) {
                    _.each(action[1], function(pos) {
                        result.push(pos);
                    });
                });
          }
      }, this);
  }
  return _.uniq(result);
}

//	this is called right after getDrops(), so use the same filter
MoveList.prototype.getDropPieces = function(pos) {
  var result = [];
  _.each(this.moves, function(move) {
//  EvZ: original code:
//      _.each(move.actions, function(action) {
//          if ((action[0] === null) && (action[1] !== null) && (action[1][0] == pos)) {
//              result.push(action[2][0]);
//          }
//      });
//  EvZ: instead, if the proper flag is set, pick only the piece from the first drop action from all actions in this move (needed for Xodd/Yodd)
		if (!move.failed) {
			for (var ia = 0 ; ia < move.actions.length ; ia++) {
				var action = move.actions[ia];
				if ((action[0] === null) && (action[1] !== null) && (action[1][0] == pos) && this.filterGetDrops( action)) {	//	EvZ: added filter
					result.push(action[2][0]);
					if (Dagaz.Model.getFirstDropPiecesOnly)	break;
				}
				//	EvZ: even stronger: only consider the first action, i.e. actions[0] - don't really like this though
				//		(appeared required for Swish & Squeeze, and does work, but wasn't required after all)
				//		(tried for Storisende, didn't work there; does work for Xodd/Yodd)
				//		(experience with Pilare shows: make sure you exclude positions that you'll never drop on, like inhandPos)
// try 2:				if (Dagaz.Model.getFirstDropPiecesOnly)	break;
			}
		}
  }, this);	//	EvZ: added this list
  return _.sortBy(result, function(piece) {
      return piece.type;
  });
}

MoveList.prototype.filterDrops = function(moves, ix) {
  var list = [];
  var pieces = [];
  _.each(moves, function(move) {
      if (move.isDropMove()) {
          list = _.union(list, move.actions[0][1]);
          pieces.push(move.actions[0][2][0].type);
      }
  });
  if ((list.length != 1) || (pieces.length == 0)) return moves;
  var pos = list[0];
  if (pieces.length > 1) {
      pieces = _.sortBy(_.union(pieces), function(type) {
          return type;
      });
  }
  if (ix >= pieces.length) ix = pieces.length - 1;
  var result = [];
  _.each(moves, function(move) {
      if (move.isDropMove() && (move.actions[0][2][0].type == pieces[ix])) {
          result.push(move);
      }
  });
  return result;
}

var isEq = function(x, y) {
  if (x === null) return y === null;
  if (y === null) return false;
  return _.intersection(x, y).length > 0;
}

MoveList.prototype.copyActions = function(move, actions, mode, sound) {
  move.mode  = mode;
  move.sound = sound;
  if (actions.length == 0) return;
  if (move.isPass()) {
      _.each(actions, function(action) {
          move.actions.push([ action[0], action[1], action[2], 1 ]);
      });
  } else {
      var result = [];
      _.each(actions, function(action) {
          _.each(move.actions, function(a) {
               if (isEq(action[0], a[0]) && isEq(action[1], a[1])) {
                   result.push([ action[0], action[1], action[2], 1 ]);
               }
          });
      });
      move.actions = result;
  }
}

MoveList.prototype.setPosition = function(pos) {
  var result = Dagaz.Model.createMove();
  if (_.indexOf(this.getStops(), pos) >= 0) {
      var moves = _.filter(this.moves, function(move) {
          var actions = this.getActions(move);
          var m = this.getMoveActions(move);
          if (m.length > 0) {
              if ((_.indexOf(m[0][0], this.position) >= 0) && (_.indexOf(m[0][1], pos) >= 0)) {
                  // Regular move
                  m[0][0] = [ this.position ];
                  m[0][1] = [ pos ];
                  this.copyActions(result, actions, move.mode, move.sound);
                  return true;
              }
              if (Dagaz.Model.smartFrom && (this.position == null) && (_.indexOf(m[0][0], pos) >= 0)) {
                  // Smart from move
                  m[0][0] = [ pos ];
                  this.copyActions(result, actions, move.mode, move.sound);
                  return true;
              }
              if (Dagaz.Model.smartTo && (this.position == null) && (_.indexOf(m[0][1], pos) >= 0)) {
                  // Smart to move
                  m[0][1] = [ pos ];
                  this.copyActions(result, actions, move.mode, move.sound);
                  return true;
              }
          } else {
              var n = _.chain(actions)
               .filter(isNoMove)
               .filter(function(action) {
                   if ((action[0] !== null) && (_.indexOf(action[0], pos) >= 0)) {
                       // Capture move
                       action[0] = [ pos ];
                       return true;
                   }
                   if (Dagaz.Model.keyDropActionIsFirst) {		//	EvZ: ignore all other actions (introduced for Blackout)
                   		if (action !== actions[ 0]) return false;
                   }
                   if ((action[1] !== null) && (_.indexOf(action[1], pos) >= 0)) {
                       // Drop move
                       if (!this.filterGetDrops || this.filterGetDrops( action)) {		//	EvZ: custom drop filter, because this.moves still holds all
						   action[1] = [ pos ];
						   return true;
                       }
                   }
                   return false;
                }, this).value();														//	EvZ: added this list
              if ((this.position === null) && (n.length > 0)) {
                  this.copyActions(result, actions, move.mode, move.sound);
                  return true;
              }
          }
      }, this);
      if (moves.length != 0) {
			//	EvZ: make sure result comes first i.e. simplest first (see Chess960)
			if (moves.length > 1) {
				moves = _.sortBy( moves, function( move) { return move.actions.length; });
				
				//	EvZ: introduced for Pylyx, also used in Hanniball a.o.: 
				//	key actions may differ by piece only (other actions may differ too) - let player choose
				if (Dagaz.Model.chooseFromEqualMoves) {
					//	collect all (key) pieces from these moves, and put them all in the result move, thus triggering a popup
					//	the proper move is subsequently chosen by calling selectFromPiece() below
					var pieces = [];
					var resultKeyAction = this.findKeyMoveAction( result);
					if (!_.isUndefined( resultKeyAction)) {		//	defensive
						_.each( moves, function( move) {
							var moveKeyAction =  this.findKeyMoveAction( move);
							if (!_.isUndefined( moveKeyAction)) {		//	defensive
								if (isEq( moveKeyAction[ 0], resultKeyAction[ 0]) && isEq( moveKeyAction[ 1], resultKeyAction[ 1])) {
									pieces = pieces.concat( moveKeyAction[ 2]);
								}
							}
						}, this);
						if (pieces.length > 1) {
							resultKeyAction[ 2] = pieces;
						}
					}
				}
			}
          this.moves = moves;
          this.level++;
      }
      this.position = null;
  } else {
      if (_.indexOf(this.getStarts(), pos) >= 0) {
          if (this.position == pos) {
              this.position = null;
          } else {
              this.position = pos;
          }
      }
  }
  this.stops = null;
  return result;
}

//	EvZ: returns the first move action for which start and stop positions are different
//				or simply the first move action when Dagaz.Model.keyMoveActionIsFirst == true (introduced for Permute 4 tablet)
//		or undefined when not found
MoveList.prototype.findKeyMoveAction = function( move) {
	return Dagaz.Model.keyMoveActionIsFirst
			? move.actions[ 0]
			: _.find( this.getMoveActions( move), function( action) {
				return !isEq( action[ 0], action[ 1]);
			});
}

//	EvZ, 15-2-2020: temporarily making sure Dagaz.Util exists (Dagaz-mod.js takes care of it)
if (_.isUndefined( Dagaz.Util)) Dagaz.Util = {};

//	EvZ:
//	moves the given elem to the beginning of the list, provided it is present
//	returns the (modified) list
Dagaz.Util.moveToBegin = function( elem, list) {
	if (elem && list) {
		for (var i = 0 ; i < list.length ; i++) {
			if (elem === list[ i]) {
				if (i > 0) {	//	otherwise already good
					list.splice( i, 1);		//	remove elem
					list.unshift( elem);	//	add elem as the first
				}
				break;		//	done
			}
		}
	}
	return list;
}


//	EvZ: 
//	returns the move from this.moves (which must be set by setPosition() before) that holds given piece in its key action.
//		or undefined when not found
//	also put the selected move as the first in this.moves, because some of the Dagaz code depends on that
MoveList.prototype.selectFromPiece = function( piece) {
	this.level--;	//	temporary, since setPosition() has incremented it, so getMoveActions() looks in proper level now
	var selMove = _.find( this.moves, function( move) {
						var moveKeyAction = this.findKeyMoveAction( move);
						if (!_.isUndefined( moveKeyAction)) {		//	defensive
							return _.indexOf( moveKeyAction[ 2], piece) >= 0;
						}
						return false;
					}, this);
	 this.level++;	//	restore level
	 
	//	put the selected move as the first in this.moves
	Dagaz.Util.moveToBegin( selMove, this.moves);
	
	return selMove;
}

//	EvZ: 
//	returns the move from this.moves (which must be set by setPosition() before) that encompasses given resultMove,
//	which is assumed to be the returned result of setPosition(), that might have lost attributes of the original move (like hints).
//		or undefined when not found
//	also put the selected move as the first in this.moves, because some of the Dagaz code depends on that (probably superfluous)
MoveList.prototype.selectFromResultMove = function( resultMove) {
	this.level--;	//	temporary, since setPosition() has incremented it, so getActions() looks in proper level now
	var selMove;
//	//	first, look for an exact match of the actions (when trying to resolve a problem with Squeeze, which didn't do it)
//	selMove = _.find( this.moves, function( move) {
//					return _.isEqual( resultMove.actions, this.getActions( move));
//				}, this);
//	if (_.isUndefined( selMove)) {		//	no exact match found, so 
		//	find the move from this.moves that encompasses given resultMove (such a move is always present)
		selMove = _.find( this.moves, function( move) {
						var moveActions = this.getActions( move);
						//	does all resultMove's actions appear in these moveActions
						return _.every( resultMove.actions, function( rmAction) {
									return _.some( moveActions, function( mvAction) {
												return isEq( rmAction[ 0], mvAction[ 0])
														&& isEq( rmAction[ 1], mvAction[ 1])
														&& isEq( rmAction[ 2], mvAction[ 2]);
											});
								});
					}, this);
//	}
	this.level++;	//	restore level	 
	
	//	put the selected move as the first in this.moves
	Dagaz.Util.moveToBegin( selMove, this.moves);
	
	return selMove;
}

})();
