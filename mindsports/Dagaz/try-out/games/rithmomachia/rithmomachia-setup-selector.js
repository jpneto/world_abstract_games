(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rithmomachia-setup-selector") {
      checkVersion(design, name, value);
  }
}

var getSetupSelector = Dagaz.Model.getSetupSelector;
//	override to allow selector in thml
Dagaz.Model.getSetupSelector = function(val) {
  if (_.isUndefined(Dagaz.Model.setupSelector)) {
      var str = Dagaz.Model.getHtmlSearch();
      var result = str.match(/\?selector=([^&]*)/);
      if (result) {
          Dagaz.Model.setupSelector = +result[1];
      }
  }
  return getSetupSelector( val);	//	will not override determined Dagaz.Model.setupSelector
}

})();
