import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DropdownsAndTooltipsAPI = () => {
  const markdownFilePath = 'FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/overlaysJS/dropdownsAndTooltipsAPI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Dropdowns & Tooltips API" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DropdownsAndTooltipsAPI;
